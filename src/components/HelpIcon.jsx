import React from "react";
import { HelpCircle } from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import "./components.css";

export default function HelpIcon({ hasBottomNav = false }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t } = useTranslation(["support", "translation"]);

  const path = location.pathname.toLowerCase();
  if (path === "/help-center" || path === "/helpcenter") {
    return null;
  }

  const helpTitle = t("title", {
    ns: "support",
    defaultValue: t("helpCenter.title", "Help Center"),
  });

  return (
    <div
      className={`help-floating-container ${hasBottomNav ? "with-bottom-nav" : ""}`}
    >
      <button
        type="button"
        className="help-floating-button"
        onClick={() => navigate("/help-center")}
        title={helpTitle}
        aria-label={helpTitle}
      >
        <HelpCircle size={23} color="#FFFFFF" stroke="#FFFFFF" />
      </button>
    </div>
  );
}
