import { ArrowPathIcon } from "@heroicons/react/24/outline";

export const Loader = () => {
  return (
    <div className="flex items-center justify-center">
      <ArrowPathIcon className="h-8 w-8 text-blue-500 animate-spin" />
    </div>
  );
};
