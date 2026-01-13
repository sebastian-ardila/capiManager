'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Search, X, Check, ExternalLink, Zap, ArrowRight, Workflow, AlertTriangle, Power } from 'lucide-react';
import { Project, CapiSelection, Environment, RowState, SubscriptionStatus } from '@/lib/types';
import { Select } from './ui/Select';
import { Badge } from './ui/Badge';

interface CapiModalProps {
  isOpen: boolean;
  onClose: () => void;
  projects: Project[];
  onSelect: (selection: CapiSelection | null) => void;
  parentExecutionMode: Environment;
  parentSubscriptionType: string;
  parentStatus: string;
  currentSelection: CapiSelection | null;
}

export const CapiModal: React.FC<CapiModalProps> = ({
  isOpen,
  onClose,
  projects,
  onSelect,
  parentExecutionMode,
  parentSubscriptionType,
  parentStatus,
  currentSelection
}) => {
  const { t } = useTranslation();
  const [searchTerm, setSearchTerm] = useState('');
  const [rowsState, setRowsState] = useState<Record<string, RowState>>({});
  const [pendingSelection, setPendingSelection] = useState<CapiSelection | null>(null);

  useEffect(() => {
    if (isOpen) {
      const initial: Record<string, RowState> = {};

      projects.forEach(p => {
        const defaultVer = p.versions.find(v => v.isDefault) || p.versions[0];
        const defaultCapi = p.capis[0];

        let initialVerId = defaultVer?.id || '';
        let initialCapiId = defaultCapi?.id || '';

        if (currentSelection && currentSelection.projectName === p.name) {
            const foundVer = p.versions.find(v => v.name === currentSelection.versionName);
            const foundCapi = p.capis.find(c => c.name === currentSelection.capiName);
            if (foundVer) initialVerId = foundVer.id;
            if (foundCapi) initialCapiId = foundCapi.id;
        }

        initial[p.id] = {
          projectId: p.id,
          selectedVersionId: initialVerId,
          selectedCapiId: initialCapiId
        };
      });

      setRowsState(initial);
      setSearchTerm('');
      setPendingSelection(currentSelection);
    }
  }, [isOpen, projects, currentSelection]);

  const filteredProjects = useMemo(() => {
    if (!searchTerm.trim()) return projects;
    const lowerTerm = searchTerm.toLowerCase();
    return projects.filter(p =>
      p.capis.some(c => c.name.toLowerCase().includes(lowerTerm))
    );
  }, [projects, searchTerm]);

  useEffect(() => {
    if (!searchTerm.trim()) return;
    const lowerTerm = searchTerm.toLowerCase();

    setRowsState(prev => {
      const newState = { ...prev };
      filteredProjects.forEach(p => {
        const matchingCapi = p.capis.find(c => c.name.toLowerCase().includes(lowerTerm));
        if (matchingCapi && newState[p.id]) {
            newState[p.id] = {
                ...newState[p.id],
                selectedCapiId: matchingCapi.id
            }
        }
      });
      return newState;
    });

  }, [searchTerm, filteredProjects]);


  const handleRowChange = (projectId: string, field: 'selectedVersionId' | 'selectedCapiId', value: string) => {
    setRowsState(prev => ({
      ...prev,
      [projectId]: {
        ...prev[projectId],
        [field]: value
      }
    }));

    if (pendingSelection?.projectName === projects.find(p => p.id === projectId)?.name) {
        setPendingSelection(null);
    }
  };

  const handleToggleSelect = (project: Project) => {
    const state = rowsState[project.id];
    const version = project.versions.find(v => v.id === state.selectedVersionId);
    const capi = project.capis.find(c => c.id === state.selectedCapiId);

    if (version && capi) {
      const isCurrentlySelected = pendingSelection &&
                                  pendingSelection.projectName === project.name &&
                                  pendingSelection.capiName === capi.name;

      if (isCurrentlySelected) {
          setPendingSelection(null);
      } else {
          const newSelection: CapiSelection = {
            projectName: project.name,
            versionName: version.name,
            capiName: capi.name,
            capiMode: version.environment
          };
          setPendingSelection(newSelection);
      }
    }
  };

  const handleSave = () => {
    onSelect(pendingSelection);
    onClose();
  };

  const pluralSubType = t(`${parentSubscriptionType}_plural`).toUpperCase();
  const isActive = parentStatus === SubscriptionStatus.ACTIVE;

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col border border-gray-200">

        <div className="p-6 border-b border-gray-200 flex justify-between items-center bg-gray-50 rounded-t-xl">
          <div>
            <h2 className="text-xl font-bold text-gray-900">{t('modalTitle')}</h2>
            <p className="text-sm text-gray-500 mt-1">Configure your execution environment.</p>
          </div>
          <div className="flex items-center gap-2">
            <button
                onClick={handleSave}
                title={t('saveBtn')}
                className={`
                    p-2 rounded-full transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500
                    bg-green-100 text-green-700 hover:bg-green-200 shadow-sm
                `}
            >
                <Check className="w-5 h-5" />
            </button>
            <div className="h-6 w-px bg-gray-300 mx-1"></div>
            <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500">
                <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6 bg-white">

          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              className="pl-10 block w-full rounded-lg border-gray-300 bg-gray-50 focus:ring-blue-500 focus:border-blue-500 sm:text-sm py-3 transition-shadow border"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              autoFocus
            />
          </div>

          <div className={`
             border rounded-lg p-4 transition-all duration-300 h-60 flex flex-col justify-center relative overflow-hidden
             ${pendingSelection
               ? 'bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-100 shadow-sm'
               : 'bg-gray-50 border-gray-200 border-dashed'
             }
          `}>
              <div className="absolute top-4 left-4 flex items-center gap-2 mb-3">
                <span className={`text-xs font-bold uppercase tracking-wider ${pendingSelection ? 'text-blue-700' : 'text-gray-400'}`}>
                    {t('previewTitle')}
                </span>
              </div>

              {pendingSelection ? (
                  <div className="grid md:grid-cols-2 gap-4 animate-fade-in mt-6 h-full">
                    <div className="bg-white/60 p-3 rounded-md border border-blue-100 flex flex-col justify-between">
                        <div>
                            <span className="text-xs text-gray-500 font-semibold uppercase mb-1 block">{t('lbl_capi_execution')}</span>
                            <p className="text-sm text-gray-800 leading-snug">
                                {t('txt_capi_context', {
                                    capiName: pendingSelection.capiName,
                                    capiMode: pendingSelection.capiMode,
                                    projectName: pendingSelection.projectName
                                })}
                            </p>
                        </div>
                        <div className="mt-3 flex items-center gap-2 border-t border-blue-100 pt-2">
                            <Badge environment={pendingSelection.capiMode} />
                            <span className="text-xs text-gray-500 font-medium">Version: {pendingSelection.versionName}</span>
                        </div>
                    </div>

                    <div className="bg-white/60 p-3 rounded-md border border-blue-100 flex flex-col justify-between">
                         <div>
                            <span className="text-xs text-gray-500 font-semibold uppercase mb-1 block">{t('lbl_trigger')}</span>
                            <p className="text-sm text-gray-800 leading-snug">
                                {t('txt_trigger_context', {
                                    subType: pluralSubType,
                                    execMode: parentExecutionMode
                                })}
                            </p>
                        </div>

                        <div className={`mt-3 flex items-start gap-2 text-xs border-t pt-2 ${isActive ? 'border-green-100' : 'border-red-100'}`}>
                             {isActive ? (
                                 <Power className="w-4 h-4 text-green-600 shrink-0" />
                             ) : (
                                 <AlertTriangle className="w-4 h-4 text-red-500 shrink-0" />
                             )}
                             <span className={isActive ? 'text-green-700 font-medium' : 'text-red-600 font-medium'}>
                                {isActive ? t('txt_status_active') : t('txt_status_inactive')}
                             </span>
                        </div>
                    </div>
                  </div>
              ) : (
                  <div className="flex flex-col items-center justify-center text-center space-y-6 mt-6">

                      <div className="flex items-center gap-2 sm:gap-6 text-gray-400">
                          <div className="flex flex-col items-center gap-2 group">
                              <div className="p-3 bg-amber-50 rounded-full border border-amber-100 shadow-sm group-hover:scale-105 transition-transform">
                                 <Zap className="w-5 h-5 text-amber-500" />
                              </div>
                              <span className="text-[10px] uppercase font-bold tracking-wider text-gray-500">Event Trigger</span>
                          </div>

                          <ArrowRight className="w-4 h-4 text-gray-300" />

                          <div className="flex flex-col items-center gap-2 group">
                              <div className="p-3 bg-white rounded-full border-2 border-dashed border-gray-300 group-hover:border-blue-300 transition-colors animate-pulse">
                                 <Workflow className="w-5 h-5 text-gray-300 group-hover:text-blue-300" />
                              </div>
                              <span className="text-[10px] uppercase font-bold tracking-wider text-blue-500">Select Action</span>
                          </div>
                      </div>

                     <div className="max-w-lg">
                        <h4 className="text-sm font-semibold text-gray-900 mb-1">{t('previewEmptyTitle')}</h4>
                        <p className="text-xs text-gray-500 leading-relaxed">
                            {t('previewEmptyDesc')}
                        </p>
                     </div>
                  </div>
              )}
            </div>
        </div>

        <div className="flex-1 overflow-auto px-6 pb-6">
           <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50 sticky top-0 z-10">
                <tr>
                  <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/4">{t('tableHeaderProject')}</th>
                  <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/5">{t('tableHeaderVersion')}</th>
                  <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/6">{t('tableHeaderMode')}</th>
                  <th scope="col" className="px-3 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-1/4">{t('tableHeaderCapi')}</th>
                  <th scope="col" className="px-3 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider w-24">{t('tableHeaderAction')}</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredProjects.map((project) => {
                  const rowState = rowsState[project.id];
                  if (!rowState) return null;

                  const selectedVersion = project.versions.find(v => v.id === rowState.selectedVersionId);
                  const selectedCapi = project.capis.find(c => c.id === rowState.selectedCapiId);

                  const isRowSelected = pendingSelection
                      && pendingSelection.projectName === project.name
                      && pendingSelection.capiName === selectedCapi?.name;

                  return (
                    <tr key={project.id} className={`transition-colors group ${isRowSelected ? 'bg-blue-50/50' : 'hover:bg-gray-50'}`}>
                      <td className="px-3 py-4 text-sm font-medium text-gray-900">
                        <div className="flex items-center gap-3 relative">
                           <div className="group/tooltip relative">
                               <button
                                  className="text-gray-400 hover:text-blue-600 transition-colors focus:outline-none p-1 rounded"
                                  onClick={(e) => e.stopPropagation()}
                               >
                                  <ExternalLink className="w-4 h-4" />
                               </button>
                               <span className="
                                   invisible opacity-0 group-hover/tooltip:visible group-hover/tooltip:opacity-100
                                   absolute left-full top-1/2 -translate-y-1/2 ml-2
                                   w-max px-2 py-1 bg-gray-800 text-white text-[10px] font-medium rounded shadow-lg
                                   transition-opacity duration-75 z-20 pointer-events-none
                               ">
                                   {t('goToProject')}
                                   <span className="absolute left-0 top-1/2 -translate-x-1 -translate-y-1/2 border-y-4 border-y-transparent border-r-4 border-r-gray-800"></span>
                               </span>
                           </div>

                           {project.name}
                        </div>
                      </td>
                      <td className="px-3 py-4 text-sm text-gray-500">
                        {project.versions.length === 1 ? (
                           <div className="relative group/ver-tooltip w-full">
                               <div className="w-full py-1 px-2 text-xs h-8 border border-gray-200 bg-gray-100 text-gray-500 rounded-md flex items-center shadow-sm select-none cursor-help">
                                  <span className="truncate">
                                    {project.versions[0].name} ({project.versions[0].environment})
                                  </span>
                               </div>
                               <div className="
                                    invisible group-hover/ver-tooltip:visible opacity-0 group-hover/ver-tooltip:opacity-100
                                    absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3
                                    bg-gray-800 text-white text-[10px] leading-tight rounded-md shadow-xl z-50
                                    transition-opacity duration-75 pointer-events-none text-center
                               ">
                                   {t('tooltip_single_version_restriction')}
                                   <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-px border-4 border-transparent border-t-gray-800"></div>
                               </div>
                           </div>
                        ) : (
                          <Select
                            value={rowState.selectedVersionId}
                            onChange={(e) => handleRowChange(project.id, 'selectedVersionId', e.target.value)}
                            className="w-full !py-1 !px-2 !text-xs h-8"
                          >
                            {project.versions.map(v => (
                              <option key={v.id} value={v.id}>
                                {v.name} ({v.environment})
                              </option>
                            ))}
                          </Select>
                        )}
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap">
                        {selectedVersion && <Badge environment={selectedVersion.environment} />}
                      </td>
                      <td className="px-3 py-4 text-sm text-gray-500">
                        <Select
                           value={rowState.selectedCapiId}
                           onChange={(e) => handleRowChange(project.id, 'selectedCapiId', e.target.value)}
                           className="w-full !py-1 !px-2 !text-xs h-8"
                        >
                          {project.capis.slice(0, 5).map(c => (
                            <option key={c.id} value={c.id}>
                              {c.name}
                            </option>
                          ))}
                        </Select>
                      </td>
                      <td className="px-3 py-4 whitespace-nowrap text-right">
                        <button
                          onClick={() => handleToggleSelect(project)}
                          className={`
                            relative inline-flex h-6 w-11 flex-shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 items-center
                            ${isRowSelected ? 'bg-blue-600' : 'bg-gray-200 hover:bg-gray-300'}
                          `}
                          role="switch"
                          aria-checked={!!isRowSelected}
                        >
                          <span className="sr-only">Use setting</span>
                          <span
                            aria-hidden="true"
                            className={`
                                pointer-events-none inline-flex items-center justify-center h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out
                                ${isRowSelected ? 'translate-x-5' : 'translate-x-0'}
                            `}
                          >
                             <span className={`flex h-full w-full items-center justify-center transition-opacity duration-100 ease-out ${isRowSelected ? 'opacity-100' : 'opacity-0'}`}>
                                <Check className="h-3 w-3 text-blue-600" />
                             </span>
                          </span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filteredProjects.length === 0 && (
                  <tr>
                    <td colSpan={5} className="px-6 py-12 text-center text-sm text-gray-500">
                      No projects found matching your search.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
        </div>
      </div>
    </div>
  );
};
