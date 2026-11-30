import { ListFilter } from "lucide-react";
import { WorkspaceMenu } from "@/components/editor/WorkspaceMenu";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";

type AnonymizationControlsProps = {
  censorValues: boolean;
  keysToCensor: string;
  maxArrayLength: string;
  onCensorValuesChange: (value: boolean) => void;
  onKeysToCensorChange: (value: string) => void;
  onMaxArrayLengthChange: (value: string) => void;
};

export function AnonymizationControls({
  censorValues,
  keysToCensor,
  maxArrayLength,
  onCensorValuesChange,
  onKeysToCensorChange,
  onMaxArrayLengthChange,
}: AnonymizationControlsProps) {
  return (
    <WorkspaceMenu label="Optionen" icon={ListFilter} className="w-64">
      <div className="flex items-center justify-between gap-2 px-2 py-1.5">
        <Label htmlFor="censor-values" className="cursor-pointer">Werte maskieren</Label>
        <Switch id="censor-values" checked={censorValues} onCheckedChange={onCensorValuesChange} className="cursor-pointer" />
      </div>

      <div className="space-y-2 border-t px-2 py-2">
        <Label htmlFor="keys">Schlüssel maskieren</Label>
        <Input
          id="keys"
          value={keysToCensor}
          onChange={(event) => onKeysToCensorChange(event.currentTarget.value)}
          placeholder="email, phone"
          aria-describedby="keys-hint"
          className="h-8 bg-background"
        />
        <p id="keys-hint" className="text-xs text-muted-foreground">Schlüssel mit Kommas trennen.</p>
      </div>

      <div className="flex items-center justify-between gap-2 border-t px-2 py-2">
        <div className="space-y-1">
          <Label htmlFor="max-length">Max. Array-Länge</Label>
          <p id="max-length-hint" className="text-xs text-muted-foreground">0 = unbegrenzt</p>
        </div>
        <Input
          id="max-length"
          type="number"
          min={0}
          max={100}
          value={maxArrayLength}
          onChange={(event) => {
            const { value, valueAsNumber } = event.currentTarget;
            onMaxArrayLengthChange(valueAsNumber > 100 ? "100" : value);
          }}
          aria-describedby="max-length-hint"
          className="h-8 w-16 bg-background"
        />
      </div>
    </WorkspaceMenu>
  );
}
