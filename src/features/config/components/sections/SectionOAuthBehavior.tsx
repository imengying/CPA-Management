import { useId } from 'react';
import { useTranslation } from 'react-i18next';
import { Collapsible } from '@/components/ui/Collapsible';
import { Input } from '@/components/ui/Input';
import type { ConfigSectionProps } from '../../types';
import { invalidOAuthRule } from '../../visualOAuthErrorRules';
import { CodexLiveICEServersEditor } from '../blocks/CodexLiveICEServersEditor';
import { OAuthErrorRulesEditor } from '../blocks/OAuthErrorRulesEditor';
import { getValidationMessage } from '../blocks/shared';
import {
  FieldAnchor,
  FieldGrid,
  FieldGroup,
  FieldHint,
  FieldShell,
  FieldStack,
  ToggleRow,
} from '../fields/FieldPrimitives';

/** OAuth/file-backed provider behavior, independent of API-key provider configuration. */
export function SectionOAuthBehavior({
  values,
  validationErrors,
  disabled,
  onChange,
}: ConfigSectionProps) {
  const { t } = useTranslation();
  const scopeId = useId();
  const invalidRule =
    validationErrors?.oauthErrorRules && invalidOAuthRule(values.oauthErrorRules);
  return (
    // 作用域说明（不影响 API Key 凭据）管着下面每一项，却挂不进 <summary>（不嵌可交互元素）：
    // 放在展开后的正文开头一行，并用 aria-describedby 关联到折叠组。
    <Collapsible
      label={t('config_management.visual.additions.oauthTitle')}
      aria-describedby={scopeId}
    >
      <FieldStack>
        <FieldHint id={scopeId}>{t('config_management.visual.additions.oauthHint')}</FieldHint>

        <FieldAnchor fieldId="oauthErrorRules">
          <FieldShell
            label={t('config_management.visual.additions.oauthErrorRules.label')}
            labelId={`${scopeId}-oauthErrorRules-label`}
            hint={t('config_management.visual.additions.oauthErrorRules.hint')}
            hintId={`${scopeId}-oauthErrorRules-hint`}
            error={
              invalidRule
                ? t('config_management.visual.validation.invalid_oauth_error_rules', {
                    channel: invalidRule.channel,
                    number: invalidRule.ruleNumber,
                  })
                : undefined
            }
            errorId={`${scopeId}-oauthErrorRules-error`}
          >
            <div
              role="group"
              aria-labelledby={`${scopeId}-oauthErrorRules-label`}
              aria-describedby={`${scopeId}-oauthErrorRules-hint${
                invalidRule ? ` ${scopeId}-oauthErrorRules-error` : ''
              }`}
            >
              <OAuthErrorRulesEditor
                value={values.oauthErrorRules}
                disabled={disabled}
                onChange={(oauthErrorRules) => onChange({ oauthErrorRules })}
              />
            </div>
          </FieldShell>
        </FieldAnchor>

        <FieldGroup
          title={t('auth_files.filter_google-ultra')}
          description={t('config_management.visual.additions.googleUltraHint')}
          keepDescriptionVisible
        >
          <FieldAnchor fieldId="googleUltraClientId">
            <Input
              label={t('config_management.visual.additions.googleUltraClientId')}
              value={values.googleUltraClientId}
              onChange={(e) => onChange({ googleUltraClientId: e.target.value })}
              disabled={disabled}
            />
          </FieldAnchor>
          <FieldAnchor fieldId="googleUltraClientSecret">
            <Input
              label={t('config_management.visual.additions.googleUltraClientSecret')}
              type="password"
              autoComplete="new-password"
              value={values.googleUltraClientSecret}
              onChange={(e) => onChange({ googleUltraClientSecret: e.target.value })}
              disabled={disabled}
            />
          </FieldAnchor>
          <FieldAnchor fieldId="googleUltraClientVersion">
            <Input
              label={t('config_management.visual.additions.googleUltraClientVersion')}
              value={values.googleUltraClientVersion}
              onChange={(e) => onChange({ googleUltraClientVersion: e.target.value })}
              disabled={disabled}
              hint={t('config_management.visual.additions.googleUltraClientVersionHint')}
            />
          </FieldAnchor>
        </FieldGroup>

        <FieldGroup title={t('config_management.visual.additions.claudeTitle')}>
          <FieldGrid>
            <FieldAnchor fieldId="claudeModelLevelCooling">
              <ToggleRow
                title={t('config_management.visual.additions.claudeModelLevelCooling.label')}
                description={t('config_management.visual.additions.claudeModelLevelCooling.hint')}
                checked={values.claudeModelLevelCooling}
                disabled={disabled}
                onChange={(claudeModelLevelCooling) => onChange({ claudeModelLevelCooling })}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="claudeDisableCloakMode">
              <ToggleRow
                title={t('config_management.visual.additions.claudeDisableCloakMode.label')}
                description={t('config_management.visual.additions.claudeDisableCloakMode.hint')}
                checked={values.claudeDisableCloakMode}
                disabled={disabled}
                onChange={(claudeDisableCloakMode) => onChange({ claudeDisableCloakMode })}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="claudeCodeDisableCloakingModelList">
              <ToggleRow
                title={t(
                  'config_management.visual.additions.claudeCodeDisableCloakingModelList.label'
                )}
                description={t(
                  'config_management.visual.additions.claudeCodeDisableCloakingModelList.hint'
                )}
                checked={values.claudeCodeDisableCloakingModelList}
                disabled={disabled}
                onChange={(claudeCodeDisableCloakingModelList) =>
                  onChange({ claudeCodeDisableCloakingModelList })
                }
              />
            </FieldAnchor>
          </FieldGrid>
        </FieldGroup>
        <FieldGroup title={t('config_management.visual.additions.codexTitle')}>
          <FieldGrid>
            <FieldAnchor fieldId="codexDisableCloaking">
              <ToggleRow
                title={t('config_management.visual.additions.codexDisableCloaking.label')}
                description={t('config_management.visual.additions.codexDisableCloaking.hint')}
                checked={values.codexDisableCloaking}
                disabled={disabled}
                onChange={(codexDisableCloaking) => onChange({ codexDisableCloaking })}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexModelLevelCooling">
              <ToggleRow
                title={t('config_management.visual.additions.codexModelLevelCooling.label')}
                description={t('config_management.visual.additions.codexModelLevelCooling.hint')}
                checked={values.codexModelLevelCooling}
                disabled={disabled}
                onChange={(codexModelLevelCooling) => onChange({ codexModelLevelCooling })}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexStreamBootstrapBuffering">
              <ToggleRow
                title={t('config_management.visual.additions.codexStreamBootstrapBuffering.label')}
                description={t(
                  'config_management.visual.additions.codexStreamBootstrapBuffering.hint'
                )}
                checked={values.codexStreamBootstrapBuffering}
                disabled={disabled}
                onChange={(codexStreamBootstrapBuffering) =>
                  onChange({ codexStreamBootstrapBuffering })
                }
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexStreamBootstrapTimeout">
              <Input
                label={t('config_management.visual.additions.codexStreamBootstrapTimeout.label')}
                hint={t('config_management.visual.additions.codexStreamBootstrapTimeout.hint')}
                type="text"
                value={values.codexStreamBootstrapTimeout}
                onChange={(e) => onChange({ codexStreamBootstrapTimeout: e.target.value })}
                disabled={disabled}
                error={getValidationMessage(t, validationErrors?.codexStreamBootstrapTimeout)}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexOptimizeMultiAgentV2">
              <ToggleRow
                title={t('config_management.visual.additions.codexOptimizeMultiAgentV2.label')}
                description={t('config_management.visual.additions.codexOptimizeMultiAgentV2.hint')}
                checked={values.codexOptimizeMultiAgentV2}
                disabled={disabled}
                onChange={(codexOptimizeMultiAgentV2) => onChange({ codexOptimizeMultiAgentV2 })}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexOrphanDelegationCompatibility">
              <ToggleRow
                title={t(
                  'config_management.visual.additions.codexOrphanDelegationCompatibility.label'
                )}
                description={t(
                  'config_management.visual.additions.codexOrphanDelegationCompatibility.hint'
                )}
                checked={values.codexOrphanDelegationCompatibility}
                disabled={disabled}
                onChange={(codexOrphanDelegationCompatibility) =>
                  onChange({ codexOrphanDelegationCompatibility })
                }
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexResponseSteering">
              <ToggleRow
                title={t('config_management.visual.additions.codexResponseSteering.label')}
                description={t('config_management.visual.additions.codexResponseSteering.hint')}
                checked={values.codexResponseSteering}
                disabled={disabled}
                onChange={(codexResponseSteering) => onChange({ codexResponseSteering })}
              />
            </FieldAnchor>
          </FieldGrid>
        </FieldGroup>
        <FieldGroup title={t('config_management.visual.additions.antigravityTitle')}>
          <FieldGrid>
            <FieldAnchor fieldId="antigravityConnectionPoolEnabled">
              <ToggleRow
                title={t(
                  'config_management.visual.additions.antigravityConnectionPoolEnabled.label'
                )}
                description={t(
                  'config_management.visual.additions.antigravityConnectionPoolEnabled.hint'
                )}
                checked={values.antigravityConnectionPoolEnabled}
                disabled={disabled}
                onChange={(antigravityConnectionPoolEnabled) =>
                  onChange({ antigravityConnectionPoolEnabled })
                }
              />
            </FieldAnchor>
            <FieldAnchor fieldId="antigravityConnectionPoolIdleTimeout">
              <Input
                label={t(
                  'config_management.visual.additions.antigravityConnectionPoolIdleTimeout.label'
                )}
                hint={t(
                  'config_management.visual.additions.antigravityConnectionPoolIdleTimeout.hint'
                )}
                type="text"
                value={values.antigravityConnectionPoolIdleTimeout}
                onChange={(e) => onChange({ antigravityConnectionPoolIdleTimeout: e.target.value })}
                disabled={disabled}
                error={getValidationMessage(
                  t,
                  validationErrors?.antigravityConnectionPoolIdleTimeout
                )}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="antigravityConnectionPoolMaxIdleConnsPerHost">
              <Input
                label={t(
                  'config_management.visual.additions.antigravityConnectionPoolMaxIdleConnsPerHost.label'
                )}
                hint={t(
                  'config_management.visual.additions.antigravityConnectionPoolMaxIdleConnsPerHost.hint'
                )}
                type="number"
                value={values.antigravityConnectionPoolMaxIdleConnsPerHost}
                onChange={(e) =>
                  onChange({ antigravityConnectionPoolMaxIdleConnsPerHost: e.target.value })
                }
                disabled={disabled}
                error={getValidationMessage(
                  t,
                  validationErrors?.antigravityConnectionPoolMaxIdleConnsPerHost
                )}
              />
            </FieldAnchor>
          </FieldGrid>
        </FieldGroup>
        <FieldGroup title={t('config_management.visual.additions.xaiTitle')}>
          <FieldGrid>
            <FieldAnchor fieldId="xaiInjectXSearch">
              <ToggleRow
                title={t('config_management.visual.additions.xaiInjectXSearch.label')}
                description={t('config_management.visual.additions.xaiInjectXSearch.hint')}
                checked={values.xaiInjectXSearch}
                disabled={disabled}
                onChange={(xaiInjectXSearch) => onChange({ xaiInjectXSearch })}
              />
            </FieldAnchor>
          </FieldGrid>
        </FieldGroup>
        <FieldGroup title={t('config_management.visual.additions.liveRelayTitle')}>
          <FieldGrid>
            <FieldAnchor fieldId="codexLiveMediaRelayEnabled">
              <ToggleRow
                title={t('config_management.visual.additions.codexLiveMediaRelayEnabled.label')}
                description={t(
                  'config_management.visual.additions.codexLiveMediaRelayEnabled.hint'
                )}
                checked={values.codexLiveMediaRelayEnabled}
                disabled={disabled}
                onChange={(codexLiveMediaRelayEnabled) => onChange({ codexLiveMediaRelayEnabled })}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexLiveMediaRelayMaxSessions">
              <Input
                label={t('config_management.visual.additions.codexLiveMediaRelayMaxSessions.label')}
                hint={t('config_management.visual.additions.codexLiveMediaRelayMaxSessions.hint')}
                type="number"
                value={values.codexLiveMediaRelayMaxSessions}
                onChange={(e) => onChange({ codexLiveMediaRelayMaxSessions: e.target.value })}
                disabled={disabled}
                error={getValidationMessage(t, validationErrors?.codexLiveMediaRelayMaxSessions)}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexLiveMediaRelayDisablePrivateRemoteIPs">
              <ToggleRow
                title={t(
                  'config_management.visual.additions.codexLiveMediaRelayDisablePrivateRemoteIPs.label'
                )}
                description={t(
                  'config_management.visual.additions.codexLiveMediaRelayDisablePrivateRemoteIPs.hint'
                )}
                checked={values.codexLiveMediaRelayDisablePrivateRemoteIPs}
                disabled={disabled}
                onChange={(codexLiveMediaRelayDisablePrivateRemoteIPs) =>
                  onChange({ codexLiveMediaRelayDisablePrivateRemoteIPs })
                }
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexLiveMediaRelayPublicIP">
              <Input
                label={t('config_management.visual.additions.codexLiveMediaRelayPublicIP.label')}
                hint={t('config_management.visual.additions.codexLiveMediaRelayPublicIP.hint')}
                type="text"
                value={values.codexLiveMediaRelayPublicIP}
                onChange={(e) => onChange({ codexLiveMediaRelayPublicIP: e.target.value })}
                disabled={disabled}
                error={getValidationMessage(t, validationErrors?.codexLiveMediaRelayPublicIP)}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexLiveMediaRelayUDPPortMin">
              <Input
                label={t('config_management.visual.additions.codexLiveMediaRelayUDPPortMin.label')}
                hint={t('config_management.visual.additions.codexLiveMediaRelayUDPPortMin.hint')}
                type="number"
                value={values.codexLiveMediaRelayUDPPortMin}
                onChange={(e) => onChange({ codexLiveMediaRelayUDPPortMin: e.target.value })}
                disabled={disabled}
                error={getValidationMessage(t, validationErrors?.codexLiveMediaRelayUDPPortMin)}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexLiveMediaRelayUDPPortMax">
              <Input
                label={t('config_management.visual.additions.codexLiveMediaRelayUDPPortMax.label')}
                hint={t('config_management.visual.additions.codexLiveMediaRelayUDPPortMax.hint')}
                type="number"
                value={values.codexLiveMediaRelayUDPPortMax}
                onChange={(e) => onChange({ codexLiveMediaRelayUDPPortMax: e.target.value })}
                disabled={disabled}
                error={getValidationMessage(t, validationErrors?.codexLiveMediaRelayUDPPortMax)}
              />
            </FieldAnchor>
            <FieldAnchor fieldId="codexLiveMediaRelayICEServers" wide>
              <CodexLiveICEServersEditor
                value={values.codexLiveMediaRelayICEServers}
                disabled={disabled}
                error={getValidationMessage(t, validationErrors?.codexLiveMediaRelayICEServers)}
                onChange={(codexLiveMediaRelayICEServers) =>
                  onChange({ codexLiveMediaRelayICEServers })
                }
              />
            </FieldAnchor>
          </FieldGrid>
        </FieldGroup>
      </FieldStack>
    </Collapsible>
  );
}
