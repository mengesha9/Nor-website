"use client";

import React, { FC, Fragment } from "react";
import { Dialog, Transition } from "@headlessui/react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import ButtonPrimary from "@/shared/ButtonPrimary";
import NcInputNumber from "./NcInputNumber";

interface ModalSelectTeamSizeProps {
  teamSize: number;
  projectComplexity: number;
  duration: number;
  onChangeTeamRequirements: (key: string, value: number) => void;
  renderChildren?: (p: { openModal: () => void }) => React.ReactNode;
  showModal: boolean;
  setShowModal: (show: boolean) => void;
}

const ModalSelectTeamSize: FC<ModalSelectTeamSizeProps> = ({
  teamSize,
  projectComplexity,
  duration,
  onChangeTeamRequirements,
  renderChildren,
  showModal = false,
  setShowModal
}) => {
  const closeModal = () => setShowModal(false);
  const openModal = () => setShowModal(true);

  const renderButtonOpenModal = () => {
    return renderChildren ? (
      renderChildren({ openModal })
    ) : (
      <button onClick={openModal}>Select Requirements</button>
    );
  };

  return (
    <>
      {renderButtonOpenModal()}
      <Transition appear show={showModal} as={Fragment}>
        <Dialog
          as="div"
          className="HeroSearchFormMobile__Dialog relative z-50"
          onClose={closeModal}
        >
          <div className="fixed inset-0 bg-neutral-100 dark:bg-neutral-900">
            <div className="flex h-full">
              <Transition.Child
                as={Fragment}
                enter="ease-out transition-transform"
                enterFrom="opacity-0 translate-y-1"
                enterTo="opacity-100 translate-y-0"
                leave="ease-in-reverse transition-transform"
                leaveFrom="opacity-100 translate-y-0"
                leaveTo="opacity-0 translate-y-1"
              >
                <Dialog.Panel className="relative h-full overflow-hidden flex-1 flex flex-col justify-between">
                  <>
                    <div className="absolute left-4 top-4">
                      <button
                        className="focus:outline-none focus:ring-0"
                        onClick={closeModal}
                      >
                        <XMarkIcon className="w-5 h-5 text-black dark:text-white" />
                      </button>
                    </div>

                    <div className="flex-1 pt-12 p-1 flex flex-col">
                      <div className="flex-1 flex flex-col">
                        <div className="flex-1 grid grid-cols-1 relative divide-y divide-neutral-200 dark:divide-neutral-700">
                          <div className="p-5">
                            <h3 className="text-xl font-semibold">
                              Project Requirements
                            </h3>
                            <span className="block mt-1 text-sm text-neutral-500 dark:text-neutral-400 font-light">
                              Tell us about your project needs
                            </span>
                          </div>
                          
                          <div className="relative p-5 flex-1 flex flex-col space-y-5">
                            <NcInputNumber
                              className="w-full"
                              defaultValue={teamSize}
                              onChange={(value) => onChangeTeamRequirements("teamSize", value)}
                              max={20}
                              min={1}
                              label="Team Size Needed"
                              desc="Number of developers required"
                            />
                            
                            <NcInputNumber
                              className="w-full"
                              defaultValue={projectComplexity}
                              onChange={(value) => onChangeTeamRequirements("projectComplexity", value)}
                              max={10}
                              min={1}
                              label="Project Complexity (1-10)"
                              desc="1 = Simple, 10 = Highly Complex"
                            />
                            
                            <NcInputNumber
                              className="w-full"
                              defaultValue={duration}
                              onChange={(value) => onChangeTeamRequirements("duration", value)}
                              max={24}
                              min={1}
                              label="Estimated Duration (months)"
                              desc="Expected project timeline"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 py-3 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-700 flex justify-between">
                      <button
                        type="button"
                        className="underline font-semibold flex-shrink-0"
                        onClick={closeModal}
                      >
                        Cancel
                      </button>
                      <ButtonPrimary
                        onClick={closeModal}
                        sizeClass="px-6 py-3 !rounded-xl"
                      >
                        Confirm Requirements
                      </ButtonPrimary>
                    </div>
                  </>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
    </>
  );
};

export default ModalSelectTeamSize; 