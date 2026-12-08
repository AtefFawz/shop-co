"use client";

import api from "@/lib/api";
import { useEffect, useState, useCallback } from "react";

import { getApiErrorDetails } from "@/lib/errorUtils";
import type { ApiResponse } from "@/types/domain";
interface UseDataOptions {
  params?: Record<string, string | number | boolean | null | undefined>;
  limit?: number;
}

const useData = <T = ApiResponse>(
  URL: string,
  options?: UseDataOptions,
) => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<T | null>(null);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  const { params, limit = 10 } = options || {};

  const serializedParams = JSON.stringify(params ?? {});
  // Changing the filters resets pagination. Adjusting state while rendering (instead of
  // in an effect) avoids a wasted request for the old page followed by a cancelled one.
  const [appliedParams, setAppliedParams] = useState(serializedParams);
  if (appliedParams !== serializedParams) {
    setAppliedParams(serializedParams);
    setPage(1);
  }

  const fetchData = useCallback(
    async (signal?: AbortSignal) => {
      try {
        setLoading(true);

        const response = await api.get(URL.replace(/^\/+/, ""), {
          params: {
            ...JSON.parse(serializedParams),
            page,
            limit,
          },
          signal,
        });
        const responseData = response.data;

        setData(responseData);
        const nextTotal = Number(responseData?.pagination?.total) || 0;
        const nextTotalPages = Math.max(1, Number(responseData?.pagination?.totalPages) || 1);
        setTotalPages(nextTotalPages);
        setTotal(nextTotal);
      } catch (error: unknown) {
        const details = getApiErrorDetails(error);
        const wasCancelled =
          signal?.aborted ||
          details.name === "CanceledError" ||
          details.code === "ERR_CANCELED";

        // Navigation and rapid filter changes intentionally cancel stale requests.
        // They are not application errors and should not clutter the console.
        if (!wasCancelled) {
          setData(null);
          setTotal(0);
          setTotalPages(1);
          console.error(
            "Fetch Error:",
            details.response?.data?.message || details.message || "Unknown error",
          );
        }
      } finally {
        // An aborted request must not switch off the loading state of its successor.
        if (!signal?.aborted) setLoading(false);
      }
    },
    [URL, page, limit, serializedParams],
  );

  useEffect(() => {
    const controller = new AbortController();
    fetchData(controller.signal);
    return () => controller.abort();
  }, [fetchData, refreshKey]);

  const goToPage = (newPage: number) => {
    if (newPage < 1 || newPage > totalPages) return;
    setPage(newPage);
  };

  const refetch = () => setRefreshKey((prev) => prev + 1);

  return {
    loading,
    data,
    page,
    totalPages,
    goToPage,
    refetch,
    total,
  };
};

export default useData;
