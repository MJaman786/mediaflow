// src/services/makeRequest.ts
import axios, { AxiosError, type AxiosRequestConfig } from 'axios';
import showToast from './ShowToast';

// ─── Types ───────────────────────────────────────────────
export interface ApiResponse<T = any> {
    data: T;
    success: boolean;
    message?: string;
    statusCode?: number;
}

export interface MakeRequestOptions {
    pathname: string;              // e.g. '/search'
    method?: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
    params?: Record<string, any>;  // URL query params
    values?: Record<string, any>;  // request body (for POST/PUT/PATCH)
    showMessage?: boolean;         // whether to show success/error toasts
    showErrorMessage?: boolean;    // separate control for error toasts
}

// ─── Constants ──────────────────────────────────────────
const API_BASE_URL = import.meta.env.VITE_PEXELS_BASE_URL || 'https://api.pexels.com/v1';
const API_KEY = import.meta.env.VITE_PEXELS_API_KEY;

if (!API_KEY) {
    console.warn('⚠️ VITE_PEXELS_API_KEY is not set. Requests will fail.');
}

// ─── Core Request Function ──────────────────────────────
export default async function makeRequest<T>({
    pathname,
    method = 'GET',
    params = {},
    values = {},
    showMessage = false,
    showErrorMessage = false,
}: MakeRequestOptions): Promise<ApiResponse<T> | undefined> {
    try {
        const config: AxiosRequestConfig = {
            method,
            url: `${API_BASE_URL}${pathname}`,
            params,
            headers: {
                Authorization: API_KEY ? `Bearer ${API_KEY}` : '',
                'Content-Type': 'application/json',
            },
            data: method === 'GET' || method === 'DELETE' ? undefined : values,
        };

        const response = await axios(config);

        // ── Handle success ──
        if (showMessage) {
            showToast({
                msg: response.data?.message || 'Request successful',
                type: 'success',
            });
        }

        return {
            data: response.data,
            success: true,
            statusCode: response.status,
        };
    } catch (error) {
        // ── Handle Axios errors ──
        if (axios.isAxiosError(error)) {
            const axiosError = error as AxiosError<ApiResponse<any>>;
            const statusCode = axiosError.response?.status || 500;
            const data = axiosError.response?.data;

            // Show error toast if requested
            if (showErrorMessage || showMessage) {
                const errorMsg = data?.message || axiosError.message || 'Something went wrong';
                showToast({ msg: errorMsg, type: 'error' });
            }

            return {
                data: null as T,
                success: false,
                message: data?.message || axiosError.message,
                statusCode,
            };
        }

        // ── Network / unknown errors ──
        showToast({ msg: 'Network error, please try again.', type: 'error' });
        return undefined;
    }
}