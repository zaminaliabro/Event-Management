import { CheckCircle2, AlertTriangle, XCircle } from "lucide-react";
import { STATUS_LABEL } from "../analytics";

// Status hamesha icon + text ke saath — rang akela kabhi matlab nahi uthata,
// warna colour-blind reader ke liye badge bemaani ho jata hai.
const STYLES = {
  "on-sale": {
    Icon: CheckCircle2,
    className: "text-good border-good/30 bg-good/10",
  },
  "almost-gone": {
    Icon: AlertTriangle,
    className: "text-critical border-critical/30 bg-critical/10",
  },
  "sold-out": {
    Icon: XCircle,
    className: "text-muted border-line bg-raised",
  },
};

export default function StatusBadge({ status }) {
  const { Icon, className } = STYLES[status] ?? STYLES["on-sale"];

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium whitespace-nowrap ${className}`}
    >
      <Icon size={12} className="shrink-0" />
      {STATUS_LABEL[status]}
    </span>
  );
}
