import { lang, LANGS, setLang, t } from "../i18n";

// EN / PL / DA in the header. A choice reloads the page in that language and keeps the place on it.
export default function LangSwitch() {
  return (
    <div className="lang-switch" role="group" aria-label={t("Language")}>
      {LANGS.map(([code, short, name]) => (
        <button key={code} type="button" lang={code} title={name} aria-label={name} aria-pressed={lang === code} onClick={() => lang !== code && setLang(code)}>
          {short}
        </button>
      ))}
    </div>
  );
}
