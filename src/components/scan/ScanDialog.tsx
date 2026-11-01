import { scanQueryOptions } from "@/commands/scan";
import { Button } from "@/components/ui/button/button";
import {
  DialogClose,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { existingAlbumsIncludingIgnoredQueryOptions } from "@/db/albums";
import { useMusicPath } from "@/hooks/useMusicPath";
import type { ScanFormValues, ScanResult } from "@/types/scan";
import { ScanFormSchema } from "@/types/scan";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSuspenseQuery } from "@tanstack/react-query";
import { FolderIcon } from "lucide-react";
import type { FC } from "react";
import { useForm, useWatch } from "react-hook-form";
import { Boundaries } from "../Boundaries";
import { ScanDialogEmpty } from "./ScanDialogEmpty";
import { ScanDialogError } from "./ScanDialogError";
import { ScanDialogSkeleton } from "./ScanDialogSkeleton";
import { ScanForm } from "./ScanForm";

export const ScanDialog: FC = () => {
  return (
    <Boundaries
      getResetKey={() => "scan-dialog"}
      loader={<ScanDialogSkeleton />}
      error={ScanDialogError}
    >
      <ScanDialogContent />
    </Boundaries>
  );
};

const ScanDialogContent: FC = () => {
  const musicPath = useMusicPath();

  const { data: existingAlbums } = useSuspenseQuery(
    existingAlbumsIncludingIgnoredQueryOptions(),
  );
  const { data: scanResults } = useSuspenseQuery(
    scanQueryOptions(musicPath, existingAlbums),
  );

  if (scanResults.length === 0) {
    return <ScanDialogEmpty source={musicPath} />;
  }

  return <ScanDialogResults scanResults={scanResults} musicPath={musicPath} />;
};

const ScanDialogResults: FC<ScanDialogResultsProps> = ({
  scanResults,
  musicPath,
}) => {
  const form = useForm<ScanFormValues>({
    resolver: zodResolver(ScanFormSchema),
    defaultValues: {
      albums: scanResults.map((r) => ({ ...r, accepted: true })),
    },
  });

  const albums = useWatch({ control: form.control, name: "albums" });
  const acceptedCount = albums.filter((a) => a.accepted).length;

  const noneSelected = acceptedCount === 0;

  const toggleAll = () => {
    albums.forEach((_, i) => {
      form.setValue(`albums.${i}.accepted`, noneSelected, {
        shouldDirty: true,
        shouldValidate: true,
      });
    });
  };

  return (
    <div className="flex min-h-0 flex-1 flex-col">
      <DialogHeader className="gap-4 pt-6 pr-12 pb-4 pl-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <DialogTitle className="font-display text-3xl leading-none font-bold tracking-tighter uppercase">
            Found {scanResults.length} new album
            {scanResults.length === 1 ? "" : "s"}
          </DialogTitle>
          <DialogDescription className="font-mono text-xs">
            {acceptedCount} SELECTED · 1 FOLDER
          </DialogDescription>
        </div>
        <div className="flex flex-wrap gap-2">
          <span className="flex items-center gap-2 border border-l-4 border-border border-l-chart-1 bg-card px-3 py-2 font-mono text-xs text-muted-foreground">
            <FolderIcon className="size-3.5 shrink-0" aria-hidden="true" />
            <span className="max-w-48 truncate">{musicPath}</span>
            <span>+{scanResults.length}</span>
          </span>
        </div>
      </DialogHeader>

      <div className="min-h-0 flex-1 overflow-y-auto px-6">
        <ScanForm scanResults={scanResults} form={form} source={musicPath} />
      </div>
      <DialogFooter className="mx-0 mt-4 mb-0 rounded-none border-t-2 bg-transparent px-6 pt-4 pb-6">
        <Button
          type="button"
          variant="link"
          className="px-0 sm:mr-auto"
          onClick={toggleAll}
        >
          {noneSelected ? "Select all" : "Deselect all"}
        </Button>
        <DialogClose render={<Button variant="outline">Close</Button>} />
        <Button type="submit" form="scan-results-form">
          Add {acceptedCount}
        </Button>
      </DialogFooter>
    </div>
  );
};

type ScanDialogResultsProps = { scanResults: ScanResult[]; musicPath: string };
