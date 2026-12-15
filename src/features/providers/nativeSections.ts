import type { Config, ProviderKeyConfig } from '@/types';
import { isRecord } from '@/utils/helpers';
import { normalizeNativeProviderGroup, type NativeProviderFamily } from '@/services/api/providers';
import type { NativeSection, ProviderBrand, ProviderResource } from './types';

const nativeFamilies: ReadonlySet<ProviderBrand> = new Set([
  'gemini',
  'interactions',
  'codex',
  'meta',
  'xai',
  'claude',
  'vertex',
]);
export const isNativeFamily = (brand: ProviderBrand): brand is NativeProviderFamily =>
  nativeFamilies.has(brand);

export function buildNativeSections(
  config: Config,
  family: NativeProviderFamily,
  resources: ProviderResource[]
): NativeSection[] {
  const groups = config.providerGroups?.[family];
  if (!Array.isArray(groups)) return [];
  const byIndex = new Map<number, ProviderResource[]>();
  for (const resource of resources) {
    const index = (resource.raw as ProviderKeyConfig).source?.groupIndex;
    if (index === undefined) continue;
    const bucket = byIndex.get(index);
    if (bucket) bucket.push(resource);
    else byIndex.set(index, [resource]);
  }
  return groups.flatMap((group, groupIndex) => {
    if (!isRecord(group)) return [];
    const members = byIndex.get(groupIndex) ?? [];
    const keyCount = Array.isArray(group.keys) ? group.keys.length : 0;
    // Partner credentials already have a dedicated bundle tab. Keep genuinely empty groups.
    if (!members.length && keyCount) return [];
    const { name, baseUrl, prefix } = normalizeNativeProviderGroup(group);
    return [
      {
        source: { groupIndex, group, groups },
        name: name || `#${groupIndex + 1}`,
        baseUrl,
        prefix,
        keyCount,
        members,
      },
    ];
  });
}
