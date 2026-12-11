import { ChevronDown, ListFilter } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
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
  const { messages } = useLanguage();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button type="button" variant="outline" size="sm" className="text-xs data-[state=open]:bg-accent">
          <ListFilter aria-hidden="true" className="size-3.5" />
          {messages.options}
          <ChevronDown aria-hidden="true" className="size-3 opacity-60" />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        aria-label={messages.anonymizationOptions}
        align="end"
        collisionPadding={12}
        className="max-h-(--radix-popover-content-available-height) w-64 max-w-[calc(100vw-1.5rem)] space-y-2 overflow-auto p-2"
      >
        <div className="flex items-center justify-between gap-2 px-2 py-1.5">
          <Label htmlFor="censor-values" className="cursor-pointer">{messages.maskValues}</Label>
          <Switch id="censor-values" checked={censorValues} onCheckedChange={onCensorValuesChange} className="cursor-pointer" />
        </div>

        <div className="space-y-2 border-t px-2 py-2">
          <Label htmlFor="keys">{messages.maskKeys}</Label>
          <Input
            id="keys"
            value={keysToCensor}
            onChange={(event) => onKeysToCensorChange(event.currentTarget.value)}
            placeholder="email, phone"
            aria-describedby="keys-hint"
            className="h-8 bg-background"
          />
          <p id="keys-hint" className="text-xs text-muted-foreground">{messages.keysHint}</p>
        </div>

        <div className="flex items-center justify-between gap-2 border-t px-2 py-2">
          <div className="space-y-1">
            <Label htmlFor="max-length">{messages.maxArrayLength}</Label>
            <p id="max-length-hint" className="text-xs text-muted-foreground">{messages.arrayLengthHint}</p>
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
      </PopoverContent>
    </Popover>
  );
}
