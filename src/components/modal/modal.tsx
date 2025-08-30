import {
  Dialog,
  DialogBackdrop,
  DialogPanel,
  DialogTitle,
} from "@headlessui/react";
import Button from "components/button/button";
import { useState } from "react";

interface ModalProps {
  isOpen: boolean;
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>;
  buttonAction: (title: string) => void;
}
const Modal = (props: ModalProps) => {
  const { isOpen, setIsOpen, buttonAction } = props;
  const [title, setTitle] = useState("");
  const [error, setError] = useState(false);
  const handleBlur = () => {
    setError(title.trim() === "");
  };
  const handleClose = () => {
    setIsOpen(false);
    setTitle("");
    setError(false);
  };
  return (
    <>
      <Dialog
        open={isOpen}
        as="div"
        className="relative z-10 focus:outline-none"
        onClose={handleClose}
      >
        <DialogBackdrop className="fixed inset-0 bg-black/30" />
        <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            <DialogPanel
              transition
              className="w-full max-w-md rounded-xl bg-white p-6 backdrop-blur-2xl duration-300 ease-out data-closed:transform-[scale(95%)] data-closed:opacity-0"
            >
              <DialogTitle as="h3" className="text-xl font-medium">
                Add new task
              </DialogTitle>
              <div className="mt-2">
                <label
                  htmlFor="title"
                  className={`block mb-1 text-sm font-medium ${
                    error
                      ? "text-red-700 dark:text-red-500"
                      : "text-gray-900 dark:text-white"
                  }`}
                >
                  Task title
                </label>

                <input
                  type="text"
                  id="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  onBlur={handleBlur}
                  placeholder="Enter title"
                  className={`block w-full p-2.5 text-sm rounded-lg border focus:ring-2 focus:outline-none
                                ${
                                  error
                                    ? "bg-red-50 border-red-500 text-red-900 placeholder-red-700 focus:ring-red-500 focus:border-red-500"
                                    : "bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-400 focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white dark:placeholder-gray-400 dark:border-gray-600"
                                }
                            `}
                />

                {error && (
                  <p className="mt-2 text-sm text-red-600 dark:text-red-500">
                    Title is required!
                  </p>
                )}
              </div>

              <div className="mt-4 justify-center flex">
                <Button
                  className="h-10"
                  title="Create"
                  onClick={() => {
                    if (title) {
                      buttonAction(title);
                      handleClose();
                    } else {
                      setError(true);
                    }
                  }}
                />
              </div>
            </DialogPanel>
          </div>
        </div>
      </Dialog>
    </>
  );
};
export default Modal;
