import { LoaderCircle } from "lucide-react";
import { useTranslations } from "next-intl";

type LoadingType = {
  text?: string;
  classCss?: string;
};

const Loading = ({ text, classCss }: LoadingType) => {
  const t = useTranslations("HomePage");

  return (
    <div className={`flex h-full items-center gap-1.5 ${classCss}`}>
      <LoaderCircle className="animate-spin" />
      <small>{text ?? t("process")}</small>
    </div>
  );
};

export default Loading;
