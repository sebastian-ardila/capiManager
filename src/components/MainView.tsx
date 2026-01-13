'use client';

import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Settings, Server, Code2, Globe, AlertTriangle, Power, Info, EyeOff, Radio, CircleDashed } from 'lucide-react';
import { Select } from './ui/Select';
import { CapiModal } from './CapiModal';
import { Badge } from './ui/Badge';
import { SubscriptionType, Environment, SubscriptionStatus, CapiSelection } from '@/lib/types';
import { MOCK_PROJECTS } from '@/lib/constants';

const SkeletonCard: React.FC = () => (
  <div className="h-full min-h-[200px] w-full bg-gray-100 rounded-lg animate-pulse border border-gray-200 p-6 flex flex-col space-y-4">
    <div className="h-4 bg-gray-200 rounded w-1/3"></div>
    <div className="space-y-2">
      <div className="h-3 bg-gray-200 rounded"></div>
      <div className="h-3 bg-gray-200 rounded w-5/6"></div>
    </div>
    <div className="flex-1"></div>
    <div className="h-8 bg-gray-200 rounded w-1/4"></div>
  </div>
);

interface DynamicDescriptionProps {
  subType: string;
  execMode: string;
  status: string;
}

const DynamicDescription: React.FC<DynamicDescriptionProps> = ({ subType, execMode, status }) => {
  const { t } = useTranslation();

  if (!subType) {
    return (
      <div className="w-full h-full rounded-lg border border-gray-200 bg-gray-50/50 p-4 flex flex-col justify-center space-y-2">
        <div className="flex items-center gap-2 mb-1">
          <CircleDashed className="w-4 h-4 text-gray-400" />
          <span className="text-xs font-bold uppercase tracking-wide text-gray-500">
            Pending Configuration
          </span>
        </div>
        <p className="text-xs text-gray-500 leading-relaxed">
           Please select a <span className="font-medium text-gray-700">Subscription Type</span> to enable execution mode and status settings.
        </p>
        <div className="text-xs font-medium px-2 py-1.5 rounded border-l-2 mt-1 bg-white text-gray-400 border-gray-300 italic">
           Waiting for input...
        </div>
      </div>
    );
  }

  const isActive = status === SubscriptionStatus.ACTIVE;
  const pluralType = t(`${subType}_plural`).toUpperCase();
  const introKey = execMode === Environment.ALL ? 'desc_intro_all' : 'desc_intro';

  return (
    <div className={`
      w-full h-full rounded-lg border p-4 flex flex-col justify-center space-y-2 transition-colors
      ${isActive
        ? 'bg-indigo-50/50 border-indigo-100'
        : 'bg-gray-50 border-gray-200'
      }
    `}>
      <div className="flex items-center gap-2 mb-1">
        {isActive ? <Info className="w-4 h-4 text-indigo-500" /> : <EyeOff className="w-4 h-4 text-gray-400" />}
        <span className={`text-xs font-bold uppercase tracking-wide ${isActive ? 'text-indigo-600' : 'text-gray-500'}`}>
          {t('desc_title')}
        </span>
      </div>

      <p className="text-xs text-gray-700 leading-relaxed">
        {t(introKey, { type: pluralType, mode: execMode })}
      </p>

      <div className={`
        text-xs font-medium px-2 py-1.5 rounded border-l-2 mt-1
        ${isActive
          ? 'bg-white text-indigo-700 border-indigo-500 shadow-sm'
          : 'bg-white text-gray-500 border-gray-300 italic'
        }
      `}>
         {isActive ? t('desc_active_outcome') : t('desc_inactive_outcome')}
      </div>
    </div>
  );
};

export const MainView: React.FC = () => {
  const { t } = useTranslation();

  const [subType, setSubType] = useState<string>("");
  const [execMode, setExecMode] = useState<Environment>(Environment.ALL);
  const [status, setStatus] = useState<string>(SubscriptionStatus.ACTIVE);
  const [selectedCapi, setSelectedCapi] = useState<CapiSelection | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleCapiSelect = (selection: CapiSelection | null) => {
    setSelectedCapi(selection);
  };

  const execModes = [Environment.ALL, Environment.LIVE, Environment.TEST, Environment.ACCEPTANCE];
  const pluralSubType = subType ? t(`${subType}_plural`).toUpperCase() : '...';
  const isActive = status === SubscriptionStatus.ACTIVE;
  const isTypeSelected = subType !== "";

  return (
    <div className="max-w-6xl mx-auto space-y-8">

      <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
           <Settings className="w-5 h-5 text-gray-500" />
           <h2 className="text-lg font-semibold text-gray-900">{t('mainParams')}</h2>
        </div>

        <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">

          <div className="space-y-6">
            <Select
              label={t('subType')}
              value={subType}
              onChange={(e) => setSubType(e.target.value)}
            >
              <option value="">Select Type...</option>
              <option value={SubscriptionType.PROCESS}>PROCESSES</option>
              <option value={SubscriptionType.CONNECTOR}>CONNECTORS</option>
              <option value={SubscriptionType.DATABASE}>DATABASES</option>
            </Select>

            <Select
              label={t('status')}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              disabled={!isTypeSelected}
              className={!isTypeSelected ? 'opacity-50 cursor-not-allowed bg-gray-100' : ''}
            >
              <option value={SubscriptionStatus.ACTIVE}>{t('active')}</option>
              <option value={SubscriptionStatus.INACTIVE}>{t('inactive')}</option>
            </Select>
          </div>

          <div className="space-y-6 flex flex-col h-full">
            <div className={`flex flex-col gap-1 w-full ${!isTypeSelected ? 'opacity-50 pointer-events-none' : ''}`}>
              <label className="text-xs font-semibold uppercase text-gray-500">
                {t('execMode')}
              </label>
              <div className="flex flex-wrap gap-2 min-h-[38px] items-center">
                {execModes.map((mode) => (
                  <button
                    key={mode}
                    onClick={() => isTypeSelected && setExecMode(mode)}
                    disabled={!isTypeSelected}
                    className={`
                      px-3 py-1.5 text-xs font-medium rounded-full border transition-all flex items-center gap-1.5
                      ${execMode === mode
                        ? 'bg-blue-600 text-white border-blue-600 shadow-md'
                        : 'bg-white text-gray-600 border-gray-300 hover:bg-gray-50'
                      }
                    `}
                  >
                    {execMode === mode && <Radio className="w-3 h-3 text-white" />}
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-1 w-full flex-1">
              <label className="text-xs font-semibold uppercase text-gray-500">
                {t('lbl_description')}
              </label>
              <div className="flex-1">
                 <DynamicDescription subType={subType} execMode={execMode} status={status} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 bg-gray-50 flex items-center gap-2">
           <Code2 className="w-5 h-5 text-gray-500" />
           <h2 className="text-lg font-semibold text-gray-900">{t('capiConfig')}</h2>
        </div>

        <div className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div className="bg-white rounded-lg border border-gray-200 p-6 flex flex-col justify-center h-full min-h-[200px]">
              {!selectedCapi ? (
                  <div className="text-center space-y-4">
                      <div className="w-12 h-12 bg-blue-50 rounded-full flex items-center justify-center mx-auto">
                          <Server className="w-6 h-6 text-blue-500" />
                      </div>
                      <div>
                        <h3 className="text-sm font-medium text-gray-900">No CAPI Selected</h3>
                        <p className="text-xs text-gray-500 mt-1">Select a composite API to configure.</p>
                      </div>
                      <button
                          onClick={() => setIsModalOpen(true)}
                          className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
                      >
                          {t('selectCapiBtn')}
                      </button>
                  </div>
              ) : (
                  <div className="w-full flex flex-col h-full">
                      <div className="flex justify-between items-start mb-4">
                          <div>
                              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wide">{t('selectedCapi')}</h3>
                              <div className="text-xl font-bold text-gray-900 flex items-center gap-2 mt-1">
                                  {selectedCapi.capiName}
                              </div>
                              <div className="flex items-center gap-2 mt-1">
                                <Badge environment={selectedCapi.capiMode} />
                              </div>
                          </div>
                          <button
                               onClick={() => setIsModalOpen(true)}
                               className="text-xs text-blue-600 hover:text-blue-800 font-medium bg-blue-50 px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                          >
                              Change
                          </button>
                      </div>

                      <div className="flex items-center gap-2 text-xs text-gray-500 mb-3">
                          <Globe className="w-3 h-3" />
                          <span>{selectedCapi.projectName}</span>
                          <span className="text-gray-300">|</span>
                          <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-[10px]">{selectedCapi.versionName}</span>
                      </div>

                      <div className="mt-auto p-4 bg-blue-50 rounded-md border border-blue-100 space-y-3">
                          <div>
                              <span className="text-[10px] uppercase font-bold text-blue-400 block mb-0.5">{t('lbl_capi_execution')}</span>
                              <p className="text-xs text-blue-900 leading-snug font-medium">
                                  {t('txt_capi_context', {
                                    capiName: selectedCapi.capiName,
                                    capiMode: selectedCapi.capiMode,
                                    projectName: selectedCapi.projectName
                                  })}
                              </p>
                          </div>
                          <div className="h-px bg-blue-200"></div>
                          <div>
                              <span className="text-[10px] uppercase font-bold text-blue-400 block mb-0.5">{t('lbl_trigger')}</span>
                              <p className="text-xs text-blue-900 leading-snug">
                                 {t('txt_trigger_context', {
                                     subType: pluralSubType,
                                     execMode: execMode
                                 })}
                              </p>
                          </div>

                          <div className={`pt-2 mt-2 border-t border-dashed flex items-center gap-2 ${isActive ? 'border-green-200 text-green-700' : 'border-red-200 text-red-700'}`}>
                                {isActive ? (
                                    <Power className="w-3 h-3" />
                                ) : (
                                    <AlertTriangle className="w-3 h-3" />
                                )}
                                <span className="text-[10px] font-bold uppercase">
                                    {isActive ? t('txt_status_active') : t('txt_status_inactive')}
                                </span>
                          </div>
                      </div>
                  </div>
              )}
            </div>

            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />

          </div>
        </div>
      </section>

      <CapiModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        projects={MOCK_PROJECTS}
        onSelect={handleCapiSelect}
        parentExecutionMode={execMode}
        parentSubscriptionType={subType}
        parentStatus={status}
        currentSelection={selectedCapi}
      />
    </div>
  );
};
