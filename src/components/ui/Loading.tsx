import { LoaderCircle } from "lucide-react";

type LoadingType = {
  text?: string;
  classCss?: string;
};

const Loading = ({ text = "Processar ...", classCss }: LoadingType) => {
  return (
    <div className={`flex h-full items-center gap-1.5 ${classCss}`}>
      <LoaderCircle className="animate-spin" />
      <small>{text}</small>
    </div>
  );
};

export default Loading;
