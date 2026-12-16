import { ButtonBasicDemos } from "./basic-demo";
import { ButtonColorDemos } from "./color-demo";
import { ButtonDisabledDemos } from "./disabled-demo";
import { ButtonSizeDemos } from "./size-demo";
import { ButtonIconsDemos } from "./icons-demo";
import { ButtonLoadingDemos } from "./loading-demo";
import { ButtonFullWidthDemo } from "./full-width-demo";
import { ButtonAPIReference } from "./api-reference";

export function ButtonDemos() {
  return (
    <>
      <ButtonBasicDemos />
      <ButtonColorDemos />
      <ButtonDisabledDemos />
      <ButtonIconsDemos />
      <ButtonSizeDemos />
      <ButtonLoadingDemos />
      <ButtonFullWidthDemo />
      <ButtonAPIReference />
    </>
  );
}
