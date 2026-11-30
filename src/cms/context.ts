"use client";
import { createContext } from "react";
import { fallback } from "./fallback";
import type { CmsData } from "./types";

export type CmsState = { data: CmsData; /** true once Supabase data has been applied */ live: boolean; /** last fetch problem, if any */ error: string | null };
export const CmsContext = createContext<CmsState>({ data: fallback, live: false, error: null });
