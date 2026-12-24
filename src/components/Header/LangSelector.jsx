import { useLingui } from "@lingui/react";
import { activate } from "../../i18n";

function LangSelector() {
  const { i18n } = useLingui();
  const isFrench = i18n.locale === "fr";
  const nextLocale = isFrench ? "en" : "fr";

  return (
    <button
      type="button"
      className="lang-selector"
      lang={nextLocale}
      onClick={() => activate(nextLocale)}
    >
      {isFrench ? "English" : "Français"}
    </button>
  );
}

export default LangSelector;