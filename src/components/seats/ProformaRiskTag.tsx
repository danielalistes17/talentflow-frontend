import { Tag, Toggletip, ToggletipButton, ToggletipContent } from "@carbon/react";
import { Information } from "@carbon/icons-react";

const RISK_CONFIG = {
  none: { show: false, tagType: "gray" as const, label: "" },
  low: { show: true, tagType: "yellow" as const, label: "Worth checking" },
  medium: { show: true, tagType: "purple" as const, label: "Possibly limited" },
  high: { show: true, tagType: "red" as const, label: "Likely reserved" },
};

interface Props {
  risk: "none" | "low" | "medium" | "high";
  signals: string[];
}

export default function ProformaRiskTag({ risk, signals }: Props) {
  const config = RISK_CONFIG[risk];
  if (!config.show) return null;

  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: "0.25rem" }}>
      <Tag type={config.tagType} size="sm">
        {config.label}
      </Tag>
      {signals.length > 0 && (
        <Toggletip align="bottom">
          <ToggletipButton label="Pro forma risk details">
            <Information size={16} />
          </ToggletipButton>
          <ToggletipContent>
            <ul style={{ margin: 0, paddingLeft: "1rem" }}>
              {signals.map((s, i) => (
                <li key={i} style={{ fontSize: "0.75rem", marginBottom: "0.25rem" }}>
                  {s}
                </li>
              ))}
            </ul>
          </ToggletipContent>
        </Toggletip>
      )}
    </span>
  );
}
