/**
 * Pure view logic for the provider workbench: filtering, sorting and usage lookups.
 * Kept free of React so the list behaviour can be tested without a DOM.
 *
 * 本地版本去除了上游的赞助商多协议 bundle（fennoAI / qiniuCloud / aiCodeMirror /
 * kimi / apikeyFun）逻辑，仅保留官方提供商与 OpenAI 兼容通道。
 */

import {
  getOpenAIProviderRecentWindowStats,
  getProviderRecentWindowStats,
  getProviderUsageKey,
  type ProviderRecentUsageMap,
} from '@/components/providers/utils';
import type { OpenAIProviderConfig } from '@/types';
import type { StatusBarData } from '@/utils/recentRequests';
import type { ProviderResource } from './types';

export const getResourceSortName = (resource: ProviderResource): string =>
  (resource.name ?? resource.identifier ?? resource.apiKeyPreview ?? '').toLowerCase();

export const getResourceRecentSuccess = (
  resource: ProviderResource,
  usage: ProviderRecentUsageMap
): number => {
  if (resource.brand === 'openaiCompatibility') {
    return getOpenAIProviderRecentWindowStats(resource.raw as OpenAIProviderConfig, usage).success;
  }
  return getProviderRecentWindowStats(
    usage,
    getProviderUsageKey(resource.brand),
    resource.apiKey ?? undefined,
    resource.baseUrl ?? undefined
  ).success;
};

/** An unavailable search field must not narrow the model picker. */
export const getModelPickerView = (models: readonly string[], query: string) => {
  const showSearch = models.length > 8;
  const term = showSearch ? query.trim().toLowerCase() : '';
  const visibleModels = term ? models.filter((name) => name.toLowerCase().includes(term)) : models;
  return { showSearch, visibleModels };
};

export interface ResourceUsage {
  success: number;
  failure: number;
  statusData: StatusBarData;
}

