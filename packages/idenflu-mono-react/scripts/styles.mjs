import { readFile } from "node:fs/promises";
import { resolve } from "node:path";

// Keep the existing package palette defaults after the shared colors.
export const tokenStyles = ["src/styles/colors.css", "src/styles/tokens.css"];

export async function readTokenStyles(packageRoot) {
  return (
    await Promise.all(
      tokenStyles.map((name) => readFile(resolve(packageRoot, name), "utf8"))
    )
  ).join("\n");
}

// Package-root-relative sources, in dependency order. Keep document styles opt-in.
// Each component owns its base, variants, states and responsive rules together.
export const componentStyles = [
  "src/styles/space.css",
  ...tokenStyles,
  "src/styles/base.css",
  "src/styles/fonts.css",
  "src/components/icon/icon.css",
  "src/components/button/button.css",
  "src/components/button-group/buttonGroup.css",
  "src/components/icon-button/icon-button.css",
  "src/components/text-field/text-field.css",
  "src/components/text-area/text-area.css",
  "src/components/select/select.css",
  "src/components/selection/selection.css",
  "src/styles/fields.css",
  "src/components/segmented/segmented.css",
  "src/components/tabs/tabs.css",
  "src/components/badge/badge.css",
  "src/components/alert/alert.css",
  "src/components/accordion/accordion.css",
  "src/components/table/table.css",
  "src/components/pagination/pagination.css",
  "src/components/dialog/dialog.css",
  "src/components/drawer/drawer.css",
  "src/components/tooltip/tooltip.css",
  "src/components/dropdown-menu/dropdown-menu.css",
  "src/components/popover/popover.css",
  "src/components/toast/toast.css",
  "src/components/tree/tree.css",
  "src/components/chip/chip.css",
  "src/components/list/list.css",
  "src/components/progress/progress.css",
  "src/components/slider/slider.css",
  "src/components/slides/slides.css",
  "src/components/card/card.css",
  "src/components/skeleton/skeleton.css",
  "src/components/spinner/spinner.css",
  "src/components/nova-spinner/nova-spinner.css",
  "src/components/file-upload/file-upload.css",
  "src/components/avatar/avatar.css",
  "src/components/stepper/stepper.css",
  "src/components/number-field/number-field.css",
  "src/components/date-picker/date-picker.css",
  "src/components/datetime-picker/datetime-picker.css",
  "src/components/time-picker/time-picker.css",
  "src/components/data-state/data-state.css",
  "src/components/data-grid/data-grid.css",
  "src/components/divider/divider.css",
  "src/components/code-block/code-block.css",
  "src/components/grid/grid.css",
  // Forced-color system overrides follow normal component declarations.
  "src/styles/shared.css",
  "src/styles/theme.css",
];

export const resetStyles = "src/styles/reset.css";
export const normalizeStyles = "src/styles/normalize.css";
