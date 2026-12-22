"use client";
import Y, { useState as R, useEffect as M, createContext as Oa, useRef as O, useContext as Pa, useLayoutEffect as ke, useCallback as he, Children as Aa, isValidElement as Le, useMemo as Fa } from "react";
import { jsxs as m, jsx as a, Fragment as Q } from "react/jsx-runtime";
import { ChevronDown as Ha, Checkmark as qe, Circle as za, Cross as Ka, ChevronRight as ua, LinesThreeHorizontalWide as Wa } from "./icons/20/Stroked.es.js";
import { Checkmark as Za, Minus as Ga } from "./icons/16/Stroked.es.js";
import { Circle as Oe } from "./icons/32/Stroked.es.js";
import { Magnifier as ma, Minus as ha, Plus as Pe, ChevronRight as De, Circle as le, Checkmark as fa, Cross as Ae, ArrowLeft as we, Watch as qa, ChevronDown as Ue, Bell as Xe, Gift as Ua, Gear as Ye, ArrowRightOutgoingRectangleVertical as Xa, Broom as pa, MinusCircle as Ya } from "./icons/24/Stroked.es.js";
import Qe, { createPortal as Qa } from "react-dom";
import { CrossCircle as Ja, InformationCircle as et } from "./icons/20/Filled.es.js";
import { FileListShortReverse as at } from "./icons/20/Graphic.es.js";
import { ChevronDown as va } from "./icons/12/Filled.es.js";
import { QuestionCircle as fe } from "./icons/20/Stroked1px.es.js";
const tt = 300, qn = ({
  isOpen: e,
  onClose: t,
  header: n,
  footer: r,
  children: i,
  className: s = "",
  isOverlayCloseEnabled: o = !0
}) => {
  const [l, c] = R(e ? "in" : "hidden");
  if (M(() => {
    if (e)
      c("in");
    else if (l === "in") {
      c("out");
      const h = setTimeout(() => c("hidden"), tt);
      return () => clearTimeout(h);
    }
  }, [e]), M(() => {
    if (l !== "in") return;
    const h = (v) => {
      v.key === "Escape" && (t == null || t());
    };
    return document.addEventListener("keydown", h), () => document.removeEventListener("keydown", h);
  }, [l, t]), l === "hidden") return null;
  const d = ["action-sheet", s].filter(Boolean).join(" "), u = [
    "action-sheet__panel",
    l === "in" ? "animate-popup-in" : "animate-popup-out"
  ].join(" "), f = [
    "action-sheet__overlay",
    l === "in" ? "animate-overlay-in" : "animate-overlay-out"
  ].join(" ");
  return /* @__PURE__ */ m("div", { className: d, children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: f,
        "aria-label": "Закрыть action sheet",
        onClick: () => {
          o && (t == null || t());
        }
      }
    ),
    /* @__PURE__ */ m("aside", { className: u, role: "dialog", "aria-modal": "true", children: [
      n && /* @__PURE__ */ a("div", { className: "action-sheet__header", children: n }),
      /* @__PURE__ */ a("div", { className: "action-sheet__content ds-scroll-area", children: /* @__PURE__ */ a("div", { className: "action-sheet__content-inner", children: i }) }),
      r && /* @__PURE__ */ a("div", { className: "action-sheet__footer", children: r })
    ] })
  ] });
}, J = ({ className: e = "", style: t }) => /* @__PURE__ */ a("span", { className: `ds-spinner ${e}`, style: t, "aria-hidden": "true", children: /* @__PURE__ */ a("span", { className: "ds-spinner__ring" }) }), Un = ({
  title: e,
  description: t,
  hasDescription: n = !1,
  icon: r,
  hasIcon: i = !0,
  variant: s = "default",
  isDisabled: o = !1,
  isLoading: l = !1,
  onClick: c,
  className: d = ""
}) => {
  const u = n && typeof t < "u", f = i && typeof r < "u", h = [
    "action-sheet-button",
    "hoverOpacity",
    `action-sheet-button--${s}`,
    u ? "" : "action-sheet-button--single-line",
    o ? "is-disabled" : "",
    l ? "is-loading" : "",
    d
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      className: h,
      disabled: o || l,
      onClick: c,
      children: [
        /* @__PURE__ */ m("div", { className: "action-sheet-button__main", children: [
          f && /* @__PURE__ */ a("span", { className: "action-sheet-button__icon ds-icon ds-icon--30", "aria-hidden": "true", children: r }),
          /* @__PURE__ */ m("span", { className: "action-sheet-button__text", children: [
            /* @__PURE__ */ a("span", { className: "action-sheet-button__title ts-500-l", children: e }),
            u && /* @__PURE__ */ a("span", { className: "action-sheet-button__description ts-400-s", children: t })
          ] })
        ] }),
        l && /* @__PURE__ */ a(J, { className: "action-sheet-button__spinner" })
      ]
    }
  );
}, Xn = ({
  onClick: e,
  isDisabled: t = !1,
  isLoading: n = !1,
  className: r = ""
}) => {
  const i = [
    "action-sheet-footer",
    "hoverOpacity",
    t ? "is-disabled" : "",
    n ? "is-loading" : "",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      type: "button",
      className: i,
      disabled: t || n,
      onClick: e,
      children: [
        n && /* @__PURE__ */ a(J, { className: "action-sheet-footer__spinner" }),
        /* @__PURE__ */ a("span", { className: "action-sheet-footer__label ts-500-l", children: "Отмена" })
      ]
    }
  );
}, Yn = ({
  title: e,
  description: t,
  hasContent: n = !0,
  className: r = ""
}) => {
  const i = [
    "action-sheet-header",
    n ? "" : "action-sheet-header--empty",
    r
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: i, children: n && /* @__PURE__ */ a("div", { className: "action-sheet-header__content", children: typeof e < "u" ? /* @__PURE__ */ a("div", { className: "action-sheet-header__title ts-400-m", children: e }) : null }) });
}, Se = Oa(void 0), nt = 400, rt = 80, Fe = ({
  isOpen: e,
  onClose: t,
  header: n,
  footer: r,
  children: i,
  className: s = "",
  isOverlayCloseEnabled: o = !0
}) => {
  const l = O(null), c = O(null), d = O(0), [u, f] = R(null), [h, v] = R(e ? "in" : "hidden");
  M(() => {
    if (e)
      v("in");
    else if (h === "in") {
      v("out");
      const x = setTimeout(() => v("hidden"), nt);
      return () => clearTimeout(x);
    }
  }, [e]), M(() => {
    if (h !== "in") return;
    const x = (C) => {
      C.key === "Escape" && (t == null || t());
    };
    return document.addEventListener("keydown", x), () => document.removeEventListener("keydown", x);
  }, [h, t]);
  const p = (x) => {
    c.current = x.touches[0].clientY, d.current = 0;
  }, _ = (x) => {
    if (c.current === null) return;
    const C = x.touches[0].clientY - c.current;
    C <= 0 || (d.current = C, l.current && (l.current.style.transform = `translateY(${C}px)`));
  }, g = () => {
    d.current > rt ? t == null || t() : l.current && (l.current.style.transition = "transform 0.2s ease", l.current.style.transform = "", setTimeout(() => {
      l.current && (l.current.style.transition = "");
    }, 200)), c.current = null, d.current = 0;
  };
  if (h === "hidden") return null;
  const N = ["bottom-sheet", s].filter(Boolean).join(" "), b = [
    "bottom-sheet__panel",
    h === "in" ? "animate-slide-up-in" : "animate-slide-up-out"
  ].join(" "), y = [
    "bottom-sheet__overlay",
    h === "in" ? "animate-overlay-in" : "animate-overlay-out"
  ].join(" ");
  return /* @__PURE__ */ m("div", { className: N, children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: y,
        "aria-label": "Закрыть",
        onClick: () => {
          o && (t == null || t());
        }
      }
    ),
    /* @__PURE__ */ m(
      "aside",
      {
        ref: l,
        className: b,
        role: "dialog",
        "aria-modal": "true",
        onTouchStart: p,
        onTouchMove: _,
        onTouchEnd: g,
        children: [
          /* @__PURE__ */ a("div", { className: "bottom-sheet__handle", "aria-hidden": "true" }),
          n && /* @__PURE__ */ a("div", { className: "bottom-sheet__header", children: n }),
          /* @__PURE__ */ a("div", { className: "bottom-sheet__viewport", children: /* @__PURE__ */ m(Se.Provider, { value: u, children: [
            /* @__PURE__ */ a("div", { className: "bottom-sheet__content", children: /* @__PURE__ */ a("div", { className: "bottom-sheet__content-inner", children: i }) }),
            /* @__PURE__ */ a("div", { ref: f, className: "alert-layer" })
          ] }) }),
          r && /* @__PURE__ */ a("div", { className: "bottom-sheet__footer", children: r })
        ]
      }
    )
  ] });
}, He = ({
  title: e,
  rightAccessory: t,
  className: n = ""
}) => e ? /* @__PURE__ */ m("div", { className: ["bottom-sheet-header", n].filter(Boolean).join(" "), children: [
  /* @__PURE__ */ a("div", { className: "bottom-sheet-header__title ts-600-xl", children: e }),
  t && /* @__PURE__ */ a("div", { className: "bottom-sheet-header__right-accessory", children: t })
] }) : null, it = ({
  value: e,
  onChange: t,
  placeholder: n = "Поиск",
  className: r = ""
}) => /* @__PURE__ */ m("div", { className: ["ds-search", r].filter(Boolean).join(" "), children: [
  /* @__PURE__ */ a("span", { className: "ds-search__icon ds-icon ds-icon--24", "aria-hidden": "true", children: /* @__PURE__ */ a(ma, {}) }),
  /* @__PURE__ */ a(
    "input",
    {
      className: "ds-search__input ts-400-m",
      type: "search",
      placeholder: n,
      value: e,
      onChange: (i) => t == null ? void 0 : t(i.target.value)
    }
  ),
  e && /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: "ds-search__clear",
      "aria-label": "Очистить",
      onClick: () => t == null ? void 0 : t(""),
      children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--20", "aria-hidden": "true", children: /* @__PURE__ */ a(Ja, {}) })
    }
  )
] }), st = ({
  value: e,
  onChange: t,
  placeholder: n,
  className: r = ""
}) => /* @__PURE__ */ a("div", { className: ["bottom-sheet-search", r].filter(Boolean).join(" "), children: /* @__PURE__ */ a(it, { value: e, onChange: t, placeholder: n }) }), ot = typeof window > "u" ? M : ke, lt = 5e3;
function Je(e, t, n, r, i, s) {
  let o = e, l = 0, c, d = null, u = !0;
  function f(h) {
    if (!u) return;
    const v = d === null ? 0 : Math.min((h - d) / 1e3, 0.064);
    d = h;
    const p = -n * (o - t) - r * l;
    if (l += p * v, o += l * v, Math.abs(o - t) < 0.5 && Math.abs(l) < 0.5) {
      i(t), s();
      return;
    }
    i(o), c = requestAnimationFrame(f);
  }
  return c = requestAnimationFrame(f), () => {
    u = !1, cancelAnimationFrame(c);
  };
}
const Qn = ({
  type: e = "success",
  textAlign: t = "auto",
  isInline: n = !1,
  children: r,
  className: i = "",
  onHide: s
}) => {
  const o = Pa(Se), l = n ? o : void 0, c = !!l, d = O(null), u = O(null), f = O(() => {
  }), h = O(s);
  h.current = s, ot(() => {
    const _ = d.current, g = u.current;
    if (!_ || !g) return;
    const N = g.offsetHeight;
    let b = !1;
    const y = new ResizeObserver(() => {
      b || (_.style.height = `${g.offsetHeight}px`);
    });
    _.style.height = "0px", f.current = Je(0, N, 200, 16, (C) => {
      _.style.height = `${C}px`;
    }, () => {
      _.style.height = `${g.offsetHeight}px`, y.observe(g);
    });
    const x = setTimeout(() => {
      b = !0, f.current();
      const C = parseFloat(_.style.height) || g.offsetHeight;
      f.current = Je(C, 0, 100, 16, (S) => {
        _.style.height = `${S}px`;
      }, () => {
        var S;
        (S = h.current) == null || S.call(h);
      });
    }, lt);
    return () => {
      clearTimeout(x), f.current(), y.disconnect();
    };
  }, [l]);
  const v = [
    "alert",
    `alert--${e}`,
    t === "center" ? "alert--center" : "",
    t === "left" ? "alert--left" : "",
    c ? "alert--overlay" : "",
    i
  ].filter(Boolean).join(" ");
  if (l === null) return null;
  const p = /* @__PURE__ */ a("div", { ref: d, className: `alert__wrapper${n ? " alert__wrapper--inline" : ""}`, children: /* @__PURE__ */ a("div", { ref: u, className: v, children: /* @__PURE__ */ a("p", { className: "alert__text ts-500-s", children: r }) }) });
  return l ? Qa(p, l) : p;
}, Jn = ({
  title: e,
  description: t,
  errorMessage: n,
  left: r,
  right: i,
  variant: s = "single",
  onClick: o,
  isDisabled: l = !1,
  isError: c = !1
}) => {
  const d = c ? n : t, u = [
    "action-form-cell",
    `action-form-cell--${s}`,
    d ? "" : "action-form-cell--single-line",
    i ? "" : "action-form-cell--no-spinner",
    l ? "is-disabled" : "",
    c ? "action-form-cell--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("button", { className: u, type: "button", onClick: o, disabled: l, "aria-invalid": c || void 0, children: /* @__PURE__ */ m("div", { className: "action-form-cell__content", children: [
    /* @__PURE__ */ m("div", { className: "action-form-cell__main", children: [
      r && /* @__PURE__ */ a("div", { className: "action-form-cell__left", children: r }),
      /* @__PURE__ */ m("div", { className: `action-form-cell__text ${d ? "action-form-cell__text--dual" : ""}`, children: [
        /* @__PURE__ */ a("p", { className: "action-form-cell__title ts-500-m", children: e }),
        d && /* @__PURE__ */ a("p", { className: "action-form-cell__description ts-400-s", children: d })
      ] })
    ] }),
    i && /* @__PURE__ */ a("div", { className: "action-form-cell__right", children: i })
  ] }) });
}, ct = {
  "2xl": "ts-600-4xl",
  xl: "ts-600-2xl",
  l: "ts-600-l",
  m: "ts-600-m",
  s: "ts-600-xs",
  xs: "ts-600-xxs",
  "2xs": "ts-600-xxs",
  16: "ts-600-xxs",
  24: "ts-600-xxs",
  32: "ts-600-xs",
  40: "ts-600-m",
  48: "ts-600-m",
  56: "ts-600-l",
  64: "ts-600-l",
  72: "ts-600-2xl",
  80: "ts-600-2xl",
  120: "ts-600-4xl"
}, oe = ({
  label: e,
  imageUrl: t,
  icon: n,
  size: r = "m",
  shape: i = "superellipse",
  className: s = "",
  style: o
}) => {
  const c = [
    "avatar",
    `avatar--${r}`,
    `avatar--${i}`,
    t && "avatar--image",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: c, style: o, children: t ? /* @__PURE__ */ a("img", { src: t, alt: e || "Avatar", className: "avatar__image" }) : n ? /* @__PURE__ */ a("span", { className: "ds-icon avatar__icon", children: n }) : /* @__PURE__ */ a("span", { className: `avatar__label ${ct[r]}`, children: e }) });
}, dt = ({
  isChecked: e = !1,
  isIndeterminate: t = !1,
  isDisabled: n = !1,
  onChange: r,
  label: i,
  style: s
}) => {
  const o = (c) => {
    c.preventDefault(), c.stopPropagation(), !n && r && r(!e);
  }, l = [
    "checkbox",
    e ? "is-checked" : "",
    t ? "is-indeterminate" : "",
    n ? "is-disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      className: l,
      type: "button",
      role: "checkbox",
      "aria-checked": t ? "mixed" : e,
      "aria-label": i,
      disabled: n,
      onClick: o,
      style: s,
      children: [
        /* @__PURE__ */ a("span", { className: "checkbox__icon checkbox__icon--check", "aria-hidden": "true", children: /* @__PURE__ */ a(Za, {}) }),
        /* @__PURE__ */ a("span", { className: "checkbox__icon checkbox__icon--minus", "aria-hidden": "true", children: /* @__PURE__ */ a(Ga, {}) })
      ]
    }
  );
}, ut = ({
  isSelected: e = !1,
  isDisabled: t = !1,
  onChange: n,
  label: r
}) => {
  const i = (o) => {
    o.stopPropagation(), t || n == null || n();
  }, s = [
    "radio",
    e ? "is-selected" : "",
    t ? "is-disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "button",
    {
      className: s,
      type: "button",
      role: "radio",
      "aria-checked": e,
      "aria-label": r,
      disabled: t,
      onClick: i
    }
  );
}, mt = ({
  isSelected: e = !1,
  isDisabled: t = !1,
  onChange: n,
  label: r,
  style: i
}) => {
  const s = () => {
    !t && n && n(!e);
  }, o = [
    "switch",
    e ? "is-selected" : "",
    t ? "is-disabled" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "button",
    {
      className: o,
      type: "button",
      role: "switch",
      "aria-checked": e,
      "aria-label": r,
      disabled: t,
      onClick: s,
      style: i
    }
  );
}, de = ({
  value: e,
  color: t = "var(--primitive-neutral-4)",
  textColor: n = "var(--primitive-default)",
  size: r = "m",
  className: i = ""
}) => {
  const s = e > 99 ? "99+" : e.toString();
  return /* @__PURE__ */ a(
    "div",
    {
      className: `ds-badge ds-badge--${r} ${i}`,
      style: {
        backgroundColor: t,
        color: n
      },
      children: s
    }
  );
}, ht = ({
  value: e,
  onChange: t,
  min: n = 0,
  max: r = 999,
  step: i = 1,
  size: s = "s",
  disabled: o = !1,
  readonly: l = !1,
  className: c = ""
}) => {
  const d = [
    "ds-stepper",
    `ds-stepper--${s}`,
    o ? "ds-stepper--disabled" : "",
    c
  ].filter(Boolean).join(" "), u = o || l, f = e <= n, h = e >= r, v = (p) => ["ds-stepper__button", !u && !p ? "hoverOpacity" : "", !u && p ? "ds-stepper__button--limit" : ""].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("div", { className: d, children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: v(f),
        onClick: () => t(Math.max(n, e - i)),
        disabled: u || f,
        "aria-label": "Уменьшить",
        children: /* @__PURE__ */ a(ha, {})
      }
    ),
    /* @__PURE__ */ a("span", { className: "ds-stepper__value ts-500-m", children: e }),
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: v(h),
        onClick: () => t(Math.min(r, e + i)),
        disabled: u || h,
        "aria-label": "Увеличить",
        children: /* @__PURE__ */ a(Pe, {})
      }
    )
  ] });
}, ye = (e, t = 24) => e ?? (t === 30 ? /* @__PURE__ */ a(Oe, {}) : /* @__PURE__ */ a(le, {})), ft = ({
  variant: e = "disclosure",
  className: t = "",
  icon: n,
  secondaryIcon: r,
  text: i = "Text",
  secondaryText: s = "Text XS",
  value: o = 0,
  isChecked: l = !1,
  isDisabled: c = !1,
  avatarLabel: d = "AA",
  onCheckedChange: u,
  onStep: f
}) => {
  const h = ["ds-cell-right-accessory", t].filter(Boolean).join(" ");
  switch (e) {
    case "disclosure":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a("span", { className: "ds-cell-right-accessory__disclosure", "aria-hidden": "true", children: /* @__PURE__ */ a(De, {}) }) });
    case "checkbox":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a(
        dt,
        {
          isChecked: l,
          isDisabled: c,
          onChange: u,
          label: "Checkbox"
        }
      ) });
    case "radio":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a(
        ut,
        {
          isSelected: l,
          isDisabled: c,
          onChange: c ? void 0 : () => u == null ? void 0 : u(!l),
          label: "Radio"
        }
      ) });
    case "switch":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a(
        mt,
        {
          isSelected: l,
          isDisabled: c,
          onChange: u,
          label: "Switch"
        }
      ) });
    case "icon-30":
    case "icon-24":
    case "icon-18": {
      const v = `ds-cell-right-accessory__icon--${e.split("-")[1]}`;
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a("span", { className: `ds-cell-right-accessory__icon ${v}`, "aria-hidden": "true", children: ye(n, Number(e.split("-")[1])) }) });
    }
    case "spinner-24":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a(J, {}) });
    case "spinner-34-avatar-s":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ m("div", { className: "ds-cell-right-accessory__row", children: [
        /* @__PURE__ */ a("span", { className: "ds-cell-right-accessory__spinner-large", children: /* @__PURE__ */ a(J, { className: "ds-cell-right-accessory__spinner-large-inner" }) }),
        /* @__PURE__ */ a(oe, { size: "s", shape: "circle", label: d })
      ] }) });
    case "avatar-m":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a(oe, { size: "m", shape: "circle", label: d }) });
    case "avatar-s":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a(oe, { size: "s", shape: "circle", label: d }) });
    case "text-l":
    case "text-m":
    case "text-s": {
      const v = `ds-cell-right-accessory__${e}`;
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a("span", { className: `${v} ${e === "text-l" ? "ts-500-l" : e === "text-m" ? "ts-500-m" : "ts-500-s"}`, children: i }) });
    }
    case "text-m-text-xs":
    case "table-text-m-text-m":
    case "table-text-s-text-s":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ m("div", { className: "ds-cell-right-accessory__stack", children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: e === "table-text-s-text-s" ? "ds-cell-right-accessory__text-s-muted ts-500-s" : "ds-cell-right-accessory__text-m-primary ts-500-m",
            children: i
          }
        ),
        /* @__PURE__ */ a(
          "span",
          {
            className: e === "text-m-text-xs" ? "ds-cell-right-accessory__text-xs-secondary ts-400-xs" : e === "table-text-m-text-m" ? "ds-cell-right-accessory__text-m-strong ts-500-m" : "ds-cell-right-accessory__text-s ts-500-s",
            children: s
          }
        )
      ] }) });
    case "text-l-disclosure":
    case "text-s-disclosure":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ m("div", { className: "ds-cell-right-accessory__row", children: [
        /* @__PURE__ */ a(
          "span",
          {
            className: e === "text-l-disclosure" ? "ds-cell-right-accessory__text-l ts-500-l" : "ds-cell-right-accessory__text-s ts-500-s",
            children: i
          }
        ),
        /* @__PURE__ */ a("span", { className: "ds-cell-right-accessory__disclosure", "aria-hidden": "true", children: /* @__PURE__ */ a(De, {}) })
      ] }) });
    case "badge":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a(de, { value: o }) });
    case "badge-disclosure":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ m("div", { className: "ds-cell-right-accessory__row", children: [
        /* @__PURE__ */ a(de, { value: o }),
        /* @__PURE__ */ a("span", { className: "ds-cell-right-accessory__disclosure", "aria-hidden": "true", children: /* @__PURE__ */ a(De, {}) })
      ] }) });
    case "notification-indicator":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a("span", { className: "ds-cell-right-accessory__notification-indicator", "aria-hidden": "true" }) });
    case "icon-24-icon-24":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ m("div", { className: "ds-cell-right-accessory__row", children: [
        /* @__PURE__ */ a("span", { className: "ds-cell-right-accessory__icon ds-cell-right-accessory__icon--24", "aria-hidden": "true", children: ye(n, 24) }),
        /* @__PURE__ */ a("span", { className: "ds-cell-right-accessory__icon ds-cell-right-accessory__icon--24", "aria-hidden": "true", children: ye(r, 24) })
      ] }) });
    case "text-m-icon-30":
    case "text-m-icon-24":
    case "text-m-icon-18": {
      const v = `ds-cell-right-accessory__icon--${e.split("-").pop()}`;
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ m("div", { className: "ds-cell-right-accessory__row", children: [
        /* @__PURE__ */ a("span", { className: "ds-cell-right-accessory__text-m ts-500-m", children: i }),
        /* @__PURE__ */ a("span", { className: `ds-cell-right-accessory__icon ${v}`, "aria-hidden": "true", children: ye(n, Number(e.split("-").pop())) })
      ] }) });
    }
    case "stepper":
      return /* @__PURE__ */ a("div", { className: h, children: /* @__PURE__ */ a(
        ht,
        {
          value: o,
          onChange: (v) => f == null ? void 0 : f(v - o),
          disabled: c,
          size: "s"
        }
      ) });
    case "custom":
    default:
      return /* @__PURE__ */ a("div", { className: h });
  }
}, pt = {
  xl: "ts-500-xl",
  "2xl": "ts-500-2xl"
}, vt = {
  0: "accordeon-cell--content-spacing-0",
  "0-5x": "accordeon-cell--content-spacing-0-5x",
  "1x": "accordeon-cell--content-spacing-1x",
  "2x": "accordeon-cell--content-spacing-2x",
  "4x": "accordeon-cell--content-spacing-4x",
  "6x": "accordeon-cell--content-spacing-6x"
}, _t = {
  0: "accordeon-cell--list-spacing-0",
  "0-5x": "accordeon-cell--list-spacing-0-5x",
  "1x": "accordeon-cell--list-spacing-1x",
  "2x": "accordeon-cell--list-spacing-2x",
  "4x": "accordeon-cell--list-spacing-4x",
  "6x": "accordeon-cell--list-spacing-6x"
}, er = ({
  title: e,
  description: t,
  children: n,
  size: r = "xl",
  chevronPosition: i = "title",
  hasDescription: s = !0,
  hasRightAccessory: o = !0,
  rightAccessory: l,
  rightAccessoryVariant: c = "text-m",
  rightAccessoryText: d = "Text M",
  defaultOpen: u = !1,
  isOpen: f,
  onOpenChange: h,
  contentSpacing: v = "4x",
  listSpacing: p = "0",
  className: _ = ""
}) => {
  const [g, N] = R(u), b = f ?? g, y = s && !!t, x = !!n, C = () => {
    const w = !b;
    f === void 0 && N(w), h == null || h(w);
  }, S = [
    "accordeon-cell",
    `accordeon-cell--${r}`,
    `accordeon-cell--chevron-${i}`,
    vt[v],
    _t[p],
    b ? "is-open" : "",
    y ? "accordeon-cell--with-description" : "",
    _
  ].filter(Boolean).join(" "), I = /* @__PURE__ */ a(ft, { variant: c, text: d });
  return /* @__PURE__ */ m("div", { className: S, children: [
    /* @__PURE__ */ m(
      "button",
      {
        className: "accordeon-cell__header",
        type: "button",
        "aria-expanded": b,
        onClick: C,
        children: [
          /* @__PURE__ */ m("span", { className: "accordeon-cell__center", children: [
            /* @__PURE__ */ m("span", { className: "accordeon-cell__content-row", children: [
              /* @__PURE__ */ a("span", { className: `accordeon-cell__title ${pt[r]}`, children: e }),
              /* @__PURE__ */ a("span", { className: "accordeon-cell__chevron", "aria-hidden": "true", children: /* @__PURE__ */ a(Ha, {}) })
            ] }),
            y && /* @__PURE__ */ a("span", { className: "accordeon-cell__description ts-400-s", children: t })
          ] }),
          o && i === "title" && /* @__PURE__ */ a("span", { className: "accordeon-cell__right-accessory", children: l ?? I })
        ]
      }
    ),
    x && b && /* @__PURE__ */ a("div", { className: "accordeon-cell__body", children: /* @__PURE__ */ a("div", { className: "accordeon-cell__list", children: n }) })
  ] });
}, gt = ({
  size: e = "m",
  isChecked: t = !1,
  isDisabled: n = !1,
  onClick: r,
  className: i = ""
}) => {
  const s = [
    "ds-avatar-checkbox",
    `ds-avatar-checkbox--${e}`,
    t ? "is-checked" : "",
    n ? "is-disabled" : "",
    i
  ].filter(Boolean).join(" ");
  return n ? /* @__PURE__ */ a("div", { className: s, "aria-checked": t, "aria-disabled": !0, role: "checkbox", children: t && /* @__PURE__ */ a("span", { className: "ds-avatar-checkbox__icon", "aria-hidden": "true", children: /* @__PURE__ */ a(qe, {}) }) }) : /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: s,
      onClick: r,
      role: "checkbox",
      "aria-checked": t,
      children: t && /* @__PURE__ */ a("span", { className: "ds-avatar-checkbox__icon", "aria-hidden": "true", children: /* @__PURE__ */ a(qe, {}) })
    }
  );
}, Nt = {
  xl: "ts-500-xl",
  l: "ts-500-l",
  m: "ts-500-m",
  s: "ts-500-s",
  xs: "ts-500-s"
}, ne = ({
  children: e,
  variant: t = "primary",
  size: n = "m",
  isHugWidth: r = !1,
  leftAccessory: i,
  rightAccessory: s,
  isLoading: o = !1,
  isDisabled: l = !1,
  onClick: c,
  type: d = "button",
  className: u = ""
}) => {
  const f = [
    "button",
    `button--${t}`,
    `button--${n}`,
    r ? "button--hug" : "",
    o ? "is-loading" : "",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      className: f,
      type: d,
      disabled: l,
      onClick: c,
      "aria-busy": o || void 0,
      children: [
        /* @__PURE__ */ m("div", { className: "button__content", children: [
          i && /* @__PURE__ */ a("span", { className: "button__accessory", children: i }),
          /* @__PURE__ */ a("span", { className: `button__label ${Nt[n]}`, children: e }),
          s && /* @__PURE__ */ a("span", { className: "button__accessory", children: s })
        ] }),
        o && /* @__PURE__ */ a(J, {})
      ]
    }
  );
}, bt = ({
  title: e,
  subtitle: t,
  description: n,
  leftAccessory: r,
  rightAccessory: i,
  verticalPadding: s = "none",
  titleClassName: o = "ts-500-m",
  subtitleClassName: l = "ts-400-s",
  descriptionClassName: c = "ts-400-s",
  titleColor: d = "var(--primitive-primary)",
  subtitleColor: u = "var(--primitive-secondary)",
  descriptionColor: f = "var(--primitive-secondary)",
  className: h = "",
  onClick: v,
  leftAreaOnClick: p
}) => {
  const _ = [
    "ds-cell",
    v ? "ds-cell--interactive" : "",
    s !== "none" ? `ds-cell--padding-${s}` : "",
    h
  ].filter(Boolean).join(" "), g = [
    "ds-cell__right-accessory",
    t || n ? "ds-cell__right-accessory--has-secondary" : "",
    t && n ? "ds-cell__right-accessory--has-secondary-padding" : ""
  ].filter(Boolean).join(" "), N = /* @__PURE__ */ m(Q, { children: [
    t && /* @__PURE__ */ a("div", { className: `ds-cell__subtitle ${l}`, style: { color: u }, children: t }),
    /* @__PURE__ */ a("div", { className: `ds-cell__title ${o}`, style: { color: d }, children: e }),
    n && /* @__PURE__ */ a("div", { className: `ds-cell__description ${c}`, style: { color: f }, children: n })
  ] });
  return p ? /* @__PURE__ */ m("div", { className: _, children: [
    r && /* @__PURE__ */ a(
      "div",
      {
        className: "ds-cell__left-accessory ds-cell__left-accessory--interactive",
        onClick: p,
        role: "button",
        tabIndex: 0,
        children: r
      }
    ),
    /* @__PURE__ */ m("div", { className: "ds-cell__content-area", children: [
      /* @__PURE__ */ a(
        "div",
        {
          className: "ds-cell__content ds-cell__content--interactive",
          onClick: p,
          role: "button",
          tabIndex: 0,
          children: N
        }
      ),
      i && /* @__PURE__ */ a("div", { className: g, children: i })
    ] })
  ] }) : /* @__PURE__ */ m(
    "div",
    {
      className: _,
      onClick: v,
      role: v ? "button" : void 0,
      tabIndex: v ? 0 : void 0,
      children: [
        r && /* @__PURE__ */ a("div", { className: "ds-cell__left-accessory", children: r }),
        /* @__PURE__ */ m("div", { className: "ds-cell__content-area", children: [
          /* @__PURE__ */ a("div", { className: "ds-cell__content", children: N }),
          i && /* @__PURE__ */ a("div", { className: g, children: i })
        ] })
      ]
    }
  );
}, ar = ({
  variant: e = "avatar",
  className: t = "",
  icon: n,
  avatarLabel: r = "AA",
  isChecked: i = !1,
  onClick: s
}) => {
  const o = ["ds-cell-left-accessory", t].filter(Boolean).join(" ");
  switch (e) {
    case "avatar":
      return /* @__PURE__ */ a("div", { className: o, children: /* @__PURE__ */ a(oe, { size: "m", shape: "circle", label: r }) });
    case "icon-30":
    case "icon-24":
    case "icon-18": {
      const l = `ds-cell-left-accessory__icon--${e.split("-")[1]}`;
      return /* @__PURE__ */ a("div", { className: o, children: /* @__PURE__ */ a("span", { className: `ds-cell-left-accessory__icon ${l}`, "aria-hidden": "true", children: n ?? (e === "icon-30" ? /* @__PURE__ */ a(Oe, {}) : /* @__PURE__ */ a(le, {})) }) });
    }
    case "card-preview":
      return /* @__PURE__ */ a("div", { className: o, children: /* @__PURE__ */ a("span", { className: "ds-cell-left-accessory__card-preview", "aria-hidden": "true" }) });
    case "avatar-checkbox":
      return /* @__PURE__ */ a("div", { className: o, children: /* @__PURE__ */ a(gt, { isChecked: i, onClick: s }) });
    case "add-button":
      return /* @__PURE__ */ a("div", { className: o, children: /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          className: "ds-cell-left-accessory__add-button",
          onClick: s,
          "aria-label": "Add",
          children: /* @__PURE__ */ a("span", { className: "ds-cell-left-accessory__add-icon", "aria-hidden": "true", children: n ?? /* @__PURE__ */ a(Pe, {}) })
        }
      ) });
    case "file":
      return /* @__PURE__ */ a("div", { className: o, children: /* @__PURE__ */ a("span", { className: "ds-cell-left-accessory__file-container", "aria-hidden": "true", children: /* @__PURE__ */ a("span", { className: "ds-cell-left-accessory__file-icon", children: n ?? /* @__PURE__ */ a(at, {}) }) }) });
    case "custom":
    default:
      return /* @__PURE__ */ a("div", { className: o });
  }
}, _a = 600, ze = 1023, tr = 1279, yt = _a, xt = 280, ea = 320, ga = ({
  isOpen: e,
  onClose: t,
  triggerRef: n,
  label: r,
  value: i,
  hasSearch: s = !1,
  searchPlaceholder: o = "Поиск",
  onSearchChange: l,
  isLoading: c = !1,
  isEmpty: d = !1,
  emptyText: u = "Ничего не найдено",
  children: f
}) => {
  const [h, v] = R(!1), [p, _] = R(!1), [g, N] = R(!1), [b, y] = R({ left: 0, width: ea }), [x, C] = R("");
  M(() => {
    const T = () => N(window.innerWidth < yt);
    return T(), window.addEventListener("resize", T), () => window.removeEventListener("resize", T);
  }, []);
  const S = () => {
    if (!n.current) return;
    const T = n.current.getBoundingClientRect(), z = Math.max(T.width, ea);
    window.innerHeight - T.bottom >= xt ? y({ top: T.bottom + 4, left: T.left, width: z }) : y({ bottom: window.innerHeight - T.top + 4, left: T.left, width: z });
  };
  M(() => {
    if (!g) {
      if (e)
        _(!1), v(!0);
      else if (h) {
        _(!0);
        const T = setTimeout(() => {
          v(!1), _(!1);
        }, 300);
        return () => clearTimeout(T);
      }
    }
  }, [e, g]), M(() => {
    if (!(!e || g))
      return S(), window.addEventListener("scroll", S, { capture: !0 }), window.addEventListener("resize", S), () => {
        window.removeEventListener("scroll", S, { capture: !0 }), window.removeEventListener("resize", S);
      };
  }, [e, g]), M(() => {
    if (!e || g) return;
    const T = (z) => {
      z.key === "Escape" && t();
    };
    return document.addEventListener("keydown", T), () => document.removeEventListener("keydown", T);
  }, [e, g, t]), M(() => {
    e || C("");
  }, [e]);
  const I = /* @__PURE__ */ a("span", { className: "dropdown-popup__checkmark", "aria-hidden": "true", children: /* @__PURE__ */ a(fa, {}) }), w = /* @__PURE__ */ a("span", { className: "dropdown-popup__checkmark", "aria-hidden": "true" }), $ = Y.Children.map(f, (T) => {
    if (!Y.isValidElement(T) || T.type !== bt)
      return T;
    const z = i !== void 0 && typeof T.props.title == "string" && T.props.title === i, q = T.props.onClick;
    return Y.cloneElement(T, {
      verticalPadding: T.props.verticalPadding ?? "2x",
      titleClassName: T.props.titleClassName ?? "ts-400-m",
      rightAccessory: z ? I : w,
      onClick: q ? () => {
        q(), t();
      } : t
    });
  }), V = /* @__PURE__ */ m(Q, { children: [
    c && /* @__PURE__ */ a("div", { className: "dropdown-popup__state", children: /* @__PURE__ */ a(J, {}) }),
    !c && d && /* @__PURE__ */ a("div", { className: "dropdown-popup__state", children: /* @__PURE__ */ a("p", { className: "dropdown-popup__empty-text ts-400-m", children: u }) }),
    !c && !d && $
  ] });
  if (g) {
    const T = r || s ? /* @__PURE__ */ m(Q, { children: [
      r && /* @__PURE__ */ a(He, { title: r }),
      s && /* @__PURE__ */ a(
        st,
        {
          value: x,
          onChange: (z) => {
            C(z), l == null || l(z);
          },
          placeholder: o
        }
      )
    ] }) : void 0;
    return Qe.createPortal(
      /* @__PURE__ */ a(
        Fe,
        {
          isOpen: e,
          onClose: t,
          header: T,
          className: "dropdown-popup__sheet",
          children: V
        }
      ),
      document.body
    );
  }
  if (!h) return null;
  const P = [
    "dropdown-popup",
    p ? "dropdown-popup--exiting" : ""
  ].filter(Boolean).join(" "), Z = s && /* @__PURE__ */ a("div", { className: "dropdown-popup__search-wrap", children: /* @__PURE__ */ m("div", { className: "dropdown-popup__search", children: [
    /* @__PURE__ */ a("span", { className: "dropdown-popup__search-icon", "aria-hidden": "true", children: /* @__PURE__ */ a(ma, {}) }),
    /* @__PURE__ */ a(
      "input",
      {
        className: "dropdown-popup__search-input ts-400-m",
        type: "text",
        placeholder: o,
        onChange: (T) => l == null ? void 0 : l(T.target.value)
      }
    )
  ] }) });
  return Qe.createPortal(
    /* @__PURE__ */ m("div", { className: P, children: [
      /* @__PURE__ */ a("div", { className: "dropdown-popup__overlay", onClick: t }),
      /* @__PURE__ */ m(
        "div",
        {
          className: "dropdown-popup__panel",
          style: {
            position: "fixed",
            width: b.width,
            top: b.top,
            bottom: b.bottom,
            left: b.left
          },
          children: [
            Z,
            /* @__PURE__ */ a("div", { className: "dropdown-popup__content ds-scroll-area", children: V })
          ]
        }
      )
    ] }),
    document.body
  );
}, nr = ({
  children: e,
  variant: t = "chip",
  isSelected: n = !1,
  isDisabled: r = !1,
  onClick: i,
  onClose: s,
  leftAccessory: o,
  leftIcon: l,
  badge: c,
  isOpen: d = !1,
  className: u = "",
  popupContent: f,
  value: h,
  hasSearch: v = !1,
  searchPlaceholder: p = "Поиск",
  onSearchChange: _,
  isLoading: g = !1,
  isEmpty: N = !1,
  emptyText: b = "Ничего не найдено"
}) => {
  const [y, x] = R(!1), C = O(null), S = t === "dropdown" && f !== void 0, I = S ? y : d, w = [
    "chip",
    `chip--${t}`,
    n ? "is-selected" : "",
    r ? "is-disabled" : "",
    I ? "is-pressed" : "",
    u
  ].filter(Boolean).join(" "), $ = () => o ? o === "icon" ? /* @__PURE__ */ a("span", { className: "chip__accessory chip__accessory--left ds-icon ds-icon--xs", "aria-hidden": "true", children: l ?? /* @__PURE__ */ a(le, {}) }) : o === "logo" ? /* @__PURE__ */ a("span", { className: "chip__accessory chip__accessory--left", "aria-hidden": "true", children: /* @__PURE__ */ a("span", { className: "chip__logo" }) }) : o === "logo-stack" ? /* @__PURE__ */ m("span", { className: "chip__accessory chip__accessory--left chip__logo-stack", "aria-hidden": "true", children: [
    /* @__PURE__ */ a("span", { className: "chip__logo" }),
    /* @__PURE__ */ a("span", { className: "chip__logo" })
  ] }) : null : null, V = () => {
    S ? x((T) => !T) : i == null || i();
  }, P = (T) => {
    T.stopPropagation(), s && s(T);
  }, Z = /* @__PURE__ */ m(Q, { children: [
    $(),
    /* @__PURE__ */ a("span", { className: "chip__label ts-500-s", children: e }),
    t === "tab" && c !== void 0 && /* @__PURE__ */ a("span", { className: "chip__accessory chip__accessory--right chip__badge", "aria-hidden": "true", children: /* @__PURE__ */ a(de, { value: Number(c), size: "s" }) }),
    t === "dropdown" && /* @__PURE__ */ a("span", { className: `chip__accessory chip__caret ${I ? "is-open" : ""}`, "aria-hidden": "true", children: /* @__PURE__ */ a(va, {}) }),
    t === "action" && n && /* @__PURE__ */ a("span", { className: "chip__accessory chip__cross", "aria-hidden": "true", onClick: P })
  ] });
  return t === "dropdown" ? /* @__PURE__ */ m(Q, { children: [
    /* @__PURE__ */ a(
      "button",
      {
        ref: C,
        className: w,
        type: "button",
        disabled: r,
        onClick: V,
        children: /* @__PURE__ */ a("span", { className: "chip__dropdown", children: Z })
      }
    ),
    S && /* @__PURE__ */ a(
      ga,
      {
        isOpen: y,
        onClose: () => x(!1),
        triggerRef: C,
        value: h,
        hasSearch: v,
        searchPlaceholder: p,
        onSearchChange: _,
        isLoading: g,
        isEmpty: N,
        emptyText: b,
        children: f
      }
    )
  ] }) : /* @__PURE__ */ a(
    "button",
    {
      className: w,
      type: "button",
      disabled: r,
      onClick: i,
      children: Z
    }
  );
}, rr = ({
  trigger: e,
  isOpen: t,
  onClose: n,
  placement: r = "right",
  items: i,
  className: s = ""
}) => {
  const o = O(null);
  M(() => {
    if (!t)
      return;
    const d = (u) => {
      var h;
      const f = u.target;
      f instanceof Node && ((h = o.current) != null && h.contains(f) || n == null || n());
    };
    return document.addEventListener("mousedown", d), () => {
      document.removeEventListener("mousedown", d);
    };
  }, [t, n]);
  const l = ["context-menu-anchor", s].filter(Boolean).join(" "), c = ["context-menu", `context-menu--${r}`].join(" ");
  return /* @__PURE__ */ m("div", { ref: o, className: l, children: [
    e,
    t && /* @__PURE__ */ a("div", { className: c, children: /* @__PURE__ */ a("div", { className: "context-menu__list", children: i.map((d) => {
      const u = [
        "context-menu__item",
        "hoverOpacity",
        `context-menu__item--${d.variant ?? "default"}`,
        d.isDisabled ? "is-disabled" : ""
      ].filter(Boolean).join(" ");
      return /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          className: u,
          disabled: d.isDisabled,
          onClick: () => {
            var f;
            d.isDisabled || ((f = d.onClick) == null || f.call(d), n == null || n());
          },
          children: [
            d.icon && /* @__PURE__ */ a("span", { className: "context-menu__icon ds-icon ds-icon--m", "aria-hidden": "true", children: d.icon }),
            /* @__PURE__ */ a("span", { className: "context-menu__label ts-500-m", children: d.label })
          ]
        },
        d.key
      );
    }) }) })
  ] });
}, ir = ({
  text: e,
  title: t,
  hasTitle: n = !0,
  hasCloseIcon: r = !0,
  onClose: i,
  hasAction: s = !1,
  actionLabel: o,
  hasSpinner: l = !1,
  onActionClick: c,
  accessory: d = "icon",
  icon: u,
  avatar: f,
  size: h = "s",
  className: v = ""
}) => {
  const p = n && !!t || s, _ = [
    "contextual-notification",
    `contextual-notification--${h}`,
    p ? "contextual-notification--extended" : "",
    v
  ].filter(Boolean).join(" "), g = h === "m" ? "ts-500-m" : "ts-500-s", N = h === "m" ? "ts-400-m" : "ts-400-s", b = h === "m" ? "ts-500-m" : "ts-500-s", y = h === "m" ? 20 : 16;
  return /* @__PURE__ */ m("div", { className: _, children: [
    /* @__PURE__ */ a("div", { className: "contextual-notification__accessory", children: d === "avatar" ? f : /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--18", "aria-hidden": "true", children: u ?? /* @__PURE__ */ a(za, {}) }) }),
    /* @__PURE__ */ m("div", { className: "contextual-notification__body", children: [
      /* @__PURE__ */ m("div", { className: "contextual-notification__header", children: [
        /* @__PURE__ */ m("div", { className: "contextual-notification__texts", children: [
          n && t && /* @__PURE__ */ a("p", { className: `contextual-notification__title ${g}`, children: t }),
          /* @__PURE__ */ a("p", { className: `contextual-notification__text ${N}`, children: e })
        ] }),
        r && /* @__PURE__ */ a(
          "button",
          {
            className: "contextual-notification__close hoverOpacity",
            type: "button",
            "aria-label": "Закрыть",
            onClick: i,
            children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--18", "aria-hidden": "true", children: /* @__PURE__ */ a(Ka, {}) })
          }
        )
      ] }),
      s && /* @__PURE__ */ m("div", { className: "contextual-notification__action", children: [
        /* @__PURE__ */ a(
          "button",
          {
            className: `contextual-notification__action-label ${b} hoverOpacity`,
            type: "button",
            onClick: c,
            children: o
          }
        ),
        l && /* @__PURE__ */ a(
          J,
          {
            className: "contextual-notification__spinner",
            style: { width: `${y}px`, height: `${y}px` }
          }
        )
      ] })
    ] })
  ] });
}, wt = 400, sr = ({
  isOpen: e,
  onClose: t,
  header: n,
  footer: r,
  children: i,
  className: s = ""
}) => {
  const [o, l] = R(null), [c, d] = R(e ? "in" : "hidden");
  if (M(() => {
    if (e)
      d("in");
    else if (c === "in") {
      d("out");
      const h = setTimeout(() => d("hidden"), wt);
      return () => clearTimeout(h);
    }
  }, [e]), M(() => {
    if (c !== "in") return;
    const h = (v) => {
      v.key === "Escape" && (t == null || t());
    };
    return document.addEventListener("keydown", h), () => document.removeEventListener("keydown", h);
  }, [c, t]), c === "hidden") return null;
  const u = ["drawer", s].filter(Boolean).join(" "), f = [
    "drawer__panel",
    c === "in" ? "animate-slide-right-in" : "animate-slide-right-out"
  ].join(" ");
  return /* @__PURE__ */ m("div", { className: u, children: [
    /* @__PURE__ */ a("div", { className: "drawer__overlay", "aria-hidden": "true" }),
    /* @__PURE__ */ m("aside", { className: f, role: "dialog", "aria-modal": "true", children: [
      n && /* @__PURE__ */ a("div", { className: "drawer__header", children: n }),
      /* @__PURE__ */ a("div", { className: "drawer__viewport", children: /* @__PURE__ */ m(Se.Provider, { value: o, children: [
        /* @__PURE__ */ a("div", { className: "drawer__content ds-scroll-area", children: i }),
        /* @__PURE__ */ a("div", { ref: l, className: "alert-layer" })
      ] }) }),
      r && /* @__PURE__ */ a("div", { className: "drawer__footer", children: r })
    ] })
  ] });
}, or = ({
  layout: e = "1-button",
  description: t,
  primaryAction: n,
  secondaryAction: r,
  className: i = ""
}) => {
  if (e === "empty")
    return /* @__PURE__ */ a("div", { className: ["drawer-footer", "drawer-footer--empty", i].filter(Boolean).join(" ") });
  const s = [
    "drawer-footer",
    e === "2-horizontal-buttons" ? "drawer-footer--row" : "drawer-footer--column",
    i
  ].filter(Boolean).join(" "), o = [
    "drawer-footer__buttons",
    e === "2-horizontal-buttons" ? "drawer-footer__buttons--row" : "drawer-footer__buttons--column"
  ].join(" ");
  return /* @__PURE__ */ m("div", { className: s, children: [
    t && /* @__PURE__ */ a("div", { className: "drawer-footer__description ts-400-s", children: t }),
    /* @__PURE__ */ m("div", { className: o, children: [
      r && e !== "1-button" && /* @__PURE__ */ a(
        ne,
        {
          variant: r.isSelected ? "primary" : "secondary",
          isDisabled: r.isDisabled,
          isLoading: r.isLoading,
          onClick: r.onClick,
          className: "drawer-footer__button",
          children: r.label
        }
      ),
      n && /* @__PURE__ */ a(
        ne,
        {
          variant: n.isSelected ? "primary" : "secondary",
          isDisabled: n.isDisabled,
          isLoading: n.isLoading,
          onClick: n.onClick,
          className: "drawer-footer__button",
          children: n.label
        }
      )
    ] })
  ] });
}, Ct = {
  "text-m": "ts-500-m",
  "text-l": "ts-500-l"
}, kt = ({
  children: e,
  variant: t = "text-m",
  className: n = ""
}) => {
  const r = [
    "drawer-header-title",
    `drawer-header-title--${t}`,
    Ct[t],
    n
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: r, children: e });
}, lr = ({
  title: e,
  titleVariant: t = "text-m",
  leftAccessory: n,
  hasDefaultBackArrow: r = !1,
  onLeftAccessoryClick: i,
  onClose: s,
  className: o = ""
}) => {
  const l = ["drawer-header", o].filter(Boolean).join(" "), c = n ?? (r ? /* @__PURE__ */ a("span", { className: "drawer-header__icon ds-icon ds-icon--24", "aria-hidden": "true", children: /* @__PURE__ */ a(we, {}) }) : null), d = (u, f, h) => u ? f ? /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: "drawer-header__side drawer-header__control hoverOpacity",
      onClick: f,
      "aria-label": h,
      children: u
    }
  ) : /* @__PURE__ */ a("div", { className: "drawer-header__side", children: u }) : /* @__PURE__ */ a("div", { className: "drawer-header__side drawer-header__side--empty" });
  return /* @__PURE__ */ m("div", { className: l, children: [
    d(c, i, "Открыть предыдущее действие"),
    /* @__PURE__ */ a("div", { className: "drawer-header__center", children: typeof e > "u" ? null : /* @__PURE__ */ a(kt, { variant: t, children: e }) }),
    d(
      s ? /* @__PURE__ */ a("span", { className: "drawer-header__icon ds-icon ds-icon--24", "aria-hidden": "true", children: /* @__PURE__ */ a(Ae, {}) }) : null,
      s,
      "Закрыть панель"
    )
  ] });
}, cr = ({
  orientation: e = "top",
  hasAccessory: t = !1,
  accessory: n,
  accessoryPosition: r = "center",
  className: i = ""
}) => {
  const s = e === "left" || e === "right", o = t && n !== null && n !== void 0, l = [
    "divider",
    `divider--${e}`,
    o && `divider--accessory-${r}`,
    i
  ].filter(Boolean).join(" ");
  return o ? /* @__PURE__ */ m("div", { className: l, children: [
    /* @__PURE__ */ a("span", { className: "divider__line", "aria-hidden": "true" }),
    /* @__PURE__ */ a("div", { className: `divider__accessory${s ? " divider__accessory--vertical" : ""}`, children: n }),
    /* @__PURE__ */ a("span", { className: "divider__line", "aria-hidden": "true" })
  ] }) : /* @__PURE__ */ a("div", { className: l, children: /* @__PURE__ */ a("span", { className: "divider__line", "aria-hidden": "true" }) });
}, Na = ({
  children: e,
  shape: t = "square",
  variant: n = "filled",
  size: r = "s",
  className: i = ""
}) => {
  const s = (l) => ({
    xl: "m",
    l: "s",
    m: "xs",
    s: "xxs"
  })[l] || "xxs", o = [
    "tag",
    `tag--${t}`,
    n === "outlined" && "tag--outlined",
    `tag--${r}`,
    i
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("div", { className: o, children: /* @__PURE__ */ a("span", { className: `tag__label ts-500-${s(r)}`, children: e }) });
}, dr = ({
  variant: e,
  children: t,
  className: n = ""
}) => {
  const r = ["divider-accessory", `divider-accessory--${e}`, n].filter(Boolean).join(" ");
  switch (e) {
    case "avatar":
      return /* @__PURE__ */ a("div", { className: r, children: /* @__PURE__ */ a(oe, { size: "s", shape: "circle", label: "AA" }) });
    case "badge":
      return /* @__PURE__ */ a("div", { className: r, children: /* @__PURE__ */ a(de, { value: 0 }) });
    case "icon":
      return /* @__PURE__ */ a("div", { className: `${r} divider-accessory__icon`, children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", children: /* @__PURE__ */ a(le, {}) }) });
    case "tag":
      return /* @__PURE__ */ a("div", { className: r, children: /* @__PURE__ */ a(Na, { shape: "circle", size: "m", children: t ?? "Text XS" }) });
    case "text-s":
      return /* @__PURE__ */ a("div", { className: `${r} ts-500-s`, children: t ?? "Text S" });
    case "text-m":
      return /* @__PURE__ */ a("div", { className: `${r} ts-500-m`, children: t ?? "Text M" });
    default:
      return null;
  }
};
function Ne(e = _a) {
  const [t, n] = R(!1);
  return M(() => {
    const r = window.matchMedia(`(max-width: ${e}px)`);
    n(r.matches);
    const i = (s) => n(s.matches);
    return r.addEventListener("change", i), () => r.removeEventListener("change", i);
  }, [e]), t;
}
const St = typeof window > "u" ? M : ke, Ke = ({
  trigger: e,
  children: t,
  title: n,
  placement: r = "right",
  isOpen: i,
  defaultOpen: s = !1,
  onOpenChange: o,
  className: l = ""
}) => {
  const c = Ne(), [d, u] = R(s), [f, h] = R(r), v = O(null), p = O(null), _ = i !== void 0, g = _ ? i : d;
  M(() => {
    _ || u(s);
  }, [s, _]);
  const N = (w) => {
    _ || u(w), o == null || o(w);
  }, b = he(() => {
    if (typeof window > "u" || !v.current || !p.current) return;
    const w = v.current.getBoundingClientRect(), $ = p.current.getBoundingClientRect(), V = f === "right" ? $.left - w.right : w.left - $.right, P = Math.max(0, V), Z = {
      right: window.innerWidth - w.right - P,
      left: w.left - P
    }, T = r === "right" ? "left" : "right", z = Z[r] >= $.width ? r : Z[T] >= $.width || Z[T] > Z[r] ? T : r;
    h((q) => q === z ? q : z);
  }, [r, f]);
  St(() => {
    c || b();
  }, [c, g, b]), M(() => {
    if (c || !g) return;
    window.addEventListener("scroll", b, { capture: !0 }), window.addEventListener("resize", b);
    const w = typeof ResizeObserver < "u" ? new ResizeObserver(b) : void 0;
    return v.current && (w == null || w.observe(v.current)), p.current && (w == null || w.observe(p.current)), () => {
      window.removeEventListener("scroll", b, { capture: !0 }), window.removeEventListener("resize", b), w == null || w.disconnect();
    };
  }, [c, g, b]);
  const y = ["tooltip-anchor", l].filter(Boolean).join(" "), x = [
    "tooltip",
    `tooltip--${f}`,
    !g && "tooltip--hidden"
  ].filter(Boolean).join(" "), C = typeof t == "string" ? /* @__PURE__ */ a("p", { className: "tooltip__paragraph ts-400-s", children: t }) : t;
  return /* @__PURE__ */ m("div", { ref: v, className: y, ...c ? {
    onClick: () => N(!g)
  } : {
    onMouseEnter: () => {
      b(), N(!0);
    },
    onMouseLeave: () => N(!1),
    onFocus: () => {
      b(), N(!0);
    },
    onBlur: (w) => {
      w.currentTarget.contains(w.relatedTarget) || N(!1);
    }
  }, children: [
    /* @__PURE__ */ a("div", { className: "tooltip-anchor__trigger hoverOpacity", children: e }),
    c ? /* @__PURE__ */ a(
      Fe,
      {
        isOpen: g,
        onClose: () => N(!1),
        header: n ? /* @__PURE__ */ a(He, { title: n }) : void 0,
        children: C
      }
    ) : /* @__PURE__ */ m(
      "div",
      {
        ref: p,
        className: x,
        role: "tooltip",
        "aria-hidden": !g,
        children: [
          /* @__PURE__ */ a("div", { className: "tooltip__arrow", "aria-hidden": "true" }),
          /* @__PURE__ */ a("div", { className: "tooltip__content", children: C })
        ]
      }
    )
  ] });
}, ur = ({
  label: e,
  description: t,
  errorMessage: n,
  value: r,
  onChange: i,
  isDisabled: s = !1,
  isError: o = !1,
  placeholder: l = "Выберите вариант",
  right: c,
  hasChevron: d = !0,
  hasHelpIcon: u = !1,
  helpText: f,
  children: h,
  hasSearch: v = !1,
  searchPlaceholder: p = "Поиск",
  onSearchChange: _,
  isLoading: g = !1,
  isEmpty: N = !1,
  emptyText: b = "Ничего не найдено"
}) => {
  const [y, x] = R(!1), C = O(null), S = o ? n : t, I = [
    "dropdown",
    s ? "dropdown--disabled" : "",
    o ? "dropdown--error" : "",
    y ? "dropdown--open" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(Q, { children: [
    /* @__PURE__ */ m(
      "div",
      {
        ref: C,
        className: I,
        onClick: () => {
          s || x((V) => !V);
        },
        onKeyDown: (V) => {
          (V.key === "Enter" || V.key === " ") && (V.preventDefault(), s || x((P) => !P));
        },
        role: "combobox",
        "aria-expanded": y,
        "aria-haspopup": "listbox",
        tabIndex: s ? -1 : 0,
        children: [
          /* @__PURE__ */ m("div", { className: "dropdown__content", children: [
            /* @__PURE__ */ m("div", { className: "dropdown__main", children: [
              /* @__PURE__ */ a("div", { className: "dropdown__header", children: /* @__PURE__ */ m("div", { className: "dropdown__header-main", children: [
                e && /* @__PURE__ */ a("p", { className: "dropdown__title ts-500-s", children: e }),
                e && u && (f ? /* @__PURE__ */ a(Ke, { title: e, trigger: /* @__PURE__ */ a("span", { className: "dropdown__help ds-icon", "aria-hidden": "true", onClick: (V) => V.stopPropagation(), onMouseDown: (V) => V.preventDefault(), children: /* @__PURE__ */ a(fe, {}) }), children: f }) : /* @__PURE__ */ a("span", { className: "dropdown__help ds-icon hoverOpacity", "aria-hidden": "true", children: /* @__PURE__ */ a(fe, {}) }))
              ] }) }),
              /* @__PURE__ */ a("p", { className: `dropdown__value ts-400-m${r ? "" : " is-placeholder"}`, children: r || l })
            ] }),
            /* @__PURE__ */ a("div", { className: "dropdown__accessory", children: /* @__PURE__ */ m("span", { className: "dropdown__accessory-stack", children: [
              c,
              d && /* @__PURE__ */ a("span", { className: "dropdown__chevron", "aria-hidden": "true", children: /* @__PURE__ */ a(va, {}) })
            ] }) })
          ] }),
          S && /* @__PURE__ */ m("div", { className: "dropdown__meta", children: [
            /* @__PURE__ */ a("div", { className: "dropdown__divider" }),
            /* @__PURE__ */ a("p", { className: "dropdown__description ts-400-s", children: S })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ a(
      ga,
      {
        isOpen: y,
        onClose: () => x(!1),
        triggerRef: C,
        label: e,
        value: r,
        hasSearch: v,
        searchPlaceholder: p,
        onSearchChange: _,
        isLoading: g,
        isEmpty: N,
        emptyText: b,
        children: h
      }
    )
  ] });
}, aa = (e, t) => /* @__PURE__ */ a(
  "button",
  {
    className: "feedback-banner__action",
    type: "button",
    onClick: e.onClick,
    disabled: e.isDisabled,
    children: /* @__PURE__ */ a("span", { className: "feedback-banner__action-label ts-500-m", children: e.label })
  },
  t
), mr = ({
  children: e,
  primaryAction: t,
  secondaryAction: n,
  className: r = ""
}) => {
  const i = [t, n].filter(Boolean);
  return /* @__PURE__ */ m("section", { className: ["feedback-banner", r].filter(Boolean).join(" "), children: [
    /* @__PURE__ */ a("p", { className: "feedback-banner__content ts-500-m", children: e }),
    i.length > 0 && /* @__PURE__ */ m("div", { className: "feedback-banner__actions", "aria-label": "Действия баннера", children: [
      t && aa(t, "primary"),
      n && aa(n, "secondary")
    ] })
  ] });
};
function ta(e) {
  return Aa.toArray(e).map((t, n) => ({
    key: Le(t) ? String(t.key ?? n) : `text-${n}`,
    content: t
  }));
}
function Bt({
  entry: e,
  isAnimationDisabled: t,
  delay: n,
  onAfterFadeIn: r,
  onAfterHeightUp: i,
  onAfterFadeOut: s,
  onAfterHeightDown: o,
  onExited: l
}) {
  const [c, d] = R(e.animateOnMount ? "collapsed" : "shown"), u = O(c), f = O({
    onAfterFadeIn: r,
    onAfterHeightUp: i,
    onAfterFadeOut: s,
    onAfterHeightDown: o,
    onExited: l
  });
  f.current = {
    onAfterFadeIn: r,
    onAfterHeightUp: i,
    onAfterFadeOut: s,
    onAfterHeightDown: o,
    onExited: l
  };
  const h = he((_) => {
    u.current = _, d(_);
  }, []), v = he((_) => {
    var N, b, y, x;
    if (u.current !== _) return;
    const g = f.current;
    switch (_) {
      case "enter-height":
        (N = g.onAfterHeightUp) == null || N.call(g), h("enter-fade");
        break;
      case "enter-fade":
        (b = g.onAfterFadeIn) == null || b.call(g, e.key), h("shown");
        break;
      case "exit-fade":
        (y = g.onAfterFadeOut) == null || y.call(g, e.key), h("exit-height");
        break;
      case "exit-height":
        u.current = "collapsed", (x = g.onAfterHeightDown) == null || x.call(g), g.onExited(e.key);
        break;
    }
  }, [h, e.key]);
  M(() => {
    if (t) {
      e.isPresent ? h("shown") : f.current.onExited(e.key);
      return;
    }
    if (!e.isPresent) {
      if (u.current === "collapsed") f.current.onExited(e.key);
      else if (u.current === "enter-height") h("exit-height");
      else {
        if (u.current === "exit-fade" || u.current === "exit-height") return;
        h("exit-fade");
      }
      return;
    }
    if (u.current === "exit-fade") {
      h("enter-fade");
      return;
    }
    if (u.current === "exit-height") {
      h("enter-height");
      return;
    }
    if (u.current !== "collapsed") return;
    let _ = 0;
    const g = () => {
      _ = requestAnimationFrame(() => h("enter-height"));
    }, N = window.setTimeout(g, Math.max(0, n));
    return () => {
      window.clearTimeout(N), cancelAnimationFrame(_);
    };
  }, [e.isPresent, e.key, t, n, h]), M(() => {
    if (c !== "enter-height" && c !== "enter-fade" && c !== "exit-fade" && c !== "exit-height") return;
    const g = window.setTimeout(() => v(c), 250);
    return () => window.clearTimeout(g);
  }, [c, v]);
  const p = !e.isPresent || c === "collapsed" || c === "enter-height";
  return /* @__PURE__ */ a(
    "div",
    {
      className: "ds-fading-list__item",
      "data-phase": c,
      "aria-hidden": p || void 0,
      inert: p || void 0,
      onTransitionEnd: (_) => {
        _.target === _.currentTarget && (_.propertyName === "grid-template-rows" && (c === "enter-height" || c === "exit-height") && v(c), _.propertyName === "opacity" && (c === "enter-fade" || c === "exit-fade") && v(c));
      },
      children: /* @__PURE__ */ a("div", { className: "ds-fading-list__item-inner", children: e.content })
    }
  );
}
const hr = Y.memo(function({
  children: t,
  className: n = "",
  disableInitialAnimation: r = !1,
  disableAnimation: i = !1,
  onAfterFadeIn: s,
  onAfterHeightUp: o,
  onAfterFadeOut: l,
  onAfterHeightDown: c,
  delay: d = 0,
  dataAt: u,
  "data-at": f
}) {
  const [h, v] = R(
    () => ta(t).map((_) => ({
      ..._,
      isPresent: !0,
      animateOnMount: !r && !i
    }))
  );
  ke(() => {
    const _ = ta(t), g = new Set(_.map((N) => N.key));
    v((N) => {
      const b = new Map(N.map((x) => [x.key, x])), y = _.map((x) => {
        var C;
        return {
          ...x,
          isPresent: !0,
          animateOnMount: ((C = b.get(x.key)) == null ? void 0 : C.animateOnMount) ?? !i
        };
      });
      return N.forEach((x, C) => {
        g.has(x.key) || y.splice(Math.min(C, y.length), 0, { ...x, isPresent: !1 });
      }), y.length === N.length && y.every((x, C) => x.key === N[C].key && x.content === N[C].content && x.isPresent === N[C].isPresent) ? N : y;
    });
  }, [t, i]);
  const p = he((_) => {
    v((g) => g.filter((N) => N.key !== _ || N.isPresent));
  }, []);
  return /* @__PURE__ */ a(
    "div",
    {
      className: ["ds-fading-list", n].filter(Boolean).join(" "),
      "data-at": f ?? u,
      children: h.map((_) => /* @__PURE__ */ a(
        Bt,
        {
          entry: _,
          isAnimationDisabled: i,
          delay: r ? 0 : d,
          onAfterFadeIn: s,
          onAfterHeightUp: o,
          onAfterFadeOut: l,
          onAfterHeightDown: c,
          onExited: p
        },
        _.key
      ))
    }
  );
}), $t = 200, Tt = $t + 50;
function ge(e, t) {
  if (Object.is(e, t)) return !0;
  if (Array.isArray(e) && Array.isArray(t))
    return e.length === t.length && e.every((n, r) => ge(n, t[r]));
  if (Le(e) && Le(t))
    return e.type === t.type && e.key === t.key && ge(e.props, t.props);
  if (e && t && typeof e == "object" && typeof t == "object") {
    const n = Object.getPrototypeOf(e), r = Object.getPrototypeOf(t);
    if (n !== Object.prototype || r !== Object.prototype) return !1;
    const i = e, s = t, o = Object.keys(i), l = Object.keys(s);
    return o.length === l.length && o.every((c) => Object.prototype.hasOwnProperty.call(s, c) && ge(i[c], s[c]));
  }
  return !1;
}
function It({
  children: e,
  dataAt: t = "SwitchTransitionContent"
}) {
  const [n, r] = R(e), [i, s] = R("idle"), o = O(e), l = O(null);
  o.current = e;
  const c = he(() => {
    r(o.current), s("in"), l.current !== null && cancelAnimationFrame(l.current), l.current = requestAnimationFrame(() => {
      l.current = null, s((f) => f === "in" ? "idle" : f);
    });
  }, []);
  M(() => () => {
    l.current !== null && cancelAnimationFrame(l.current);
  }, []);
  const d = !ge(e, n);
  M(() => {
    if (!d) {
      i === "out" && s("idle");
      return;
    }
    i !== "out" && s("out");
    const f = window.setTimeout(c, Tt);
    return () => window.clearTimeout(f);
  }, [d, n, i, c]);
  const u = d ? n : e;
  return /* @__PURE__ */ a(
    "div",
    {
      className: [
        "ds-switch-transition-content",
        i === "out" ? "ds-switch-transition-content--out" : "",
        i === "in" ? "ds-switch-transition-content--in" : ""
      ].filter(Boolean).join(" "),
      "data-at": t,
      onTransitionEnd: (f) => {
        f.target !== f.currentTarget || f.propertyName !== "opacity" || i === "out" && c();
      },
      children: u
    }
  );
}
const ba = Y.memo(
  It,
  (e, t) => e.dataAt === t.dataAt && ge(e.children, t.children)
);
ba.displayName = "SwitchTransitionContent";
const jt = ({
  icon: e,
  ariaLabel: t,
  variant: n = "primary",
  size: r = "m",
  isLoading: i = !1,
  isDisabled: s = !1,
  onClick: o,
  type: l = "button",
  className: c = ""
}) => {
  const d = [
    "icon-button",
    `icon-button--${n}`,
    `icon-button--${r}`,
    i ? "is-loading" : "",
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      className: d,
      type: l,
      disabled: s,
      onClick: o,
      "aria-label": t,
      "aria-busy": i || void 0,
      children: [
        /* @__PURE__ */ a("span", { className: "icon-button__icon", children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: e }) }),
        i && /* @__PURE__ */ a(J, {})
      ]
    }
  );
}, Dt = { label: "Действие" }, Et = { label: "Действие" }, ce = (e, t, n = "") => /* @__PURE__ */ a(
  ne,
  {
    variant: t,
    isDisabled: e.isDisabled,
    isLoading: e.isLoading,
    onClick: e.onClick,
    className: ["footer__button", n].filter(Boolean).join(" "),
    children: e.label
  }
), Vt = ({
  icon: e = /* @__PURE__ */ a(le, {}),
  ariaLabel: t,
  onClick: n,
  isDisabled: r = !1,
  className: i = ""
}) => /* @__PURE__ */ a(
  jt,
  {
    variant: "secondary",
    size: "m",
    icon: e,
    ariaLabel: t,
    isDisabled: r,
    onClick: n,
    className: ["footer-icon-button", i].filter(Boolean).join(" ")
  }
), fr = ({
  layout: e = "1-button",
  description: t,
  primaryAction: n = Dt,
  secondaryAction: r = Et,
  iconAction: i,
  stepperValue: s = "00",
  onStepperDecrease: o,
  onStepperIncrease: l,
  isStepperDecreaseDisabled: c = !1,
  isStepperIncreaseDisabled: d = !1,
  pageControlCount: u = 3,
  pageControlValue: f = 0,
  onPageControlChange: h,
  isVisible: v,
  className: p = ""
}) => {
  const _ = [
    "footer",
    `footer--${e}`,
    t ? "footer--with-description-slot" : "",
    v === void 0 ? "" : "footer--visibility-controlled",
    v === void 0 ? "" : v ? "animate-footer-in" : "animate-footer-out",
    p
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("footer", { className: _, "aria-hidden": v === !1, children: [
    !!t && /* @__PURE__ */ a("div", { className: "footer__description ts-400-s", children: t }),
    e === "1-button" && /* @__PURE__ */ a("div", { className: "footer__buttons footer__buttons--single", children: ce(n, "primary") }),
    e === "2-buttons-in-line" && /* @__PURE__ */ m("div", { className: "footer__buttons footer__buttons--inline", children: [
      ce(r, "secondary"),
      ce(n, "primary")
    ] }),
    e === "3-buttons" && /* @__PURE__ */ m("div", { className: "footer__buttons footer__buttons--triple", children: [
      /* @__PURE__ */ a(
        Vt,
        {
          ariaLabel: (i == null ? void 0 : i.ariaLabel) ?? "Действие",
          icon: i == null ? void 0 : i.icon,
          isDisabled: i == null ? void 0 : i.isDisabled,
          onClick: i == null ? void 0 : i.onClick
        }
      ),
      ce(r, "secondary"),
      ce(n, "primary")
    ] }),
    e === "page-control-button" && /* @__PURE__ */ m(Q, { children: [
      /* @__PURE__ */ a("div", { className: "footer__page-control", role: "tablist", "aria-label": "Страницы", children: Array.from({ length: u }, (N, b) => {
        const y = b === f;
        return /* @__PURE__ */ a(
          "button",
          {
            className: [
              "footer__page-dot",
              y ? "footer__page-dot--selected" : ""
            ].filter(Boolean).join(" "),
            type: "button",
            role: "tab",
            "aria-selected": y,
            "aria-label": `Страница ${b + 1}`,
            onClick: () => h == null ? void 0 : h(b)
          },
          b
        );
      }) }),
      /* @__PURE__ */ a("div", { className: "footer__buttons footer__buttons--single", children: ce(n, "primary") })
    ] }),
    e === "stepper-button" && /* @__PURE__ */ m("div", { className: "footer__buttons footer__buttons--stepper", children: [
      /* @__PURE__ */ m("div", { className: "footer__stepper", role: "group", "aria-label": "Количество", children: [
        /* @__PURE__ */ a(
          "button",
          {
            className: "footer__stepper-button",
            type: "button",
            "aria-label": "Уменьшить",
            disabled: c,
            onClick: o,
            children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: /* @__PURE__ */ a(ha, {}) })
          }
        ),
        /* @__PURE__ */ a("div", { className: "footer__stepper-value ts-500-m", children: s }),
        /* @__PURE__ */ a(
          "button",
          {
            className: "footer__stepper-button",
            type: "button",
            "aria-label": "Увеличить",
            disabled: d,
            onClick: l,
            children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: /* @__PURE__ */ a(Pe, {}) })
          }
        )
      ] }),
      ce(n, "primary")
    ] })
  ] });
}, Mt = 300, Lt = 400, Rt = ({
  isOpen: e,
  onClose: t,
  header: n,
  footer: r,
  children: i,
  className: s = "",
  isOverlayCloseEnabled: o = !0,
  isSheet: l = !1
}) => {
  const c = Ne(), d = O(null), u = O(null), [f, h] = R(null), [v, p] = R(!1), [_, g] = R(e ? "in" : "hidden");
  if (M(() => {
    if (e)
      g("in");
    else if (_ === "in") {
      g("out");
      const I = setTimeout(() => g("hidden"), c ? Lt : Mt);
      return () => clearTimeout(I);
    }
  }, [e]), M(() => {
    if (_ !== "in") return;
    const S = (I) => {
      I.key === "Escape" && (t == null || t());
    };
    return document.addEventListener("keydown", S), () => document.removeEventListener("keydown", S);
  }, [_, t]), M(() => {
    if (_ !== "in") {
      p(!1);
      return;
    }
    const S = d.current;
    if (!S) return;
    const I = () => {
      if (p(S.scrollTop >= 24), f) {
        const $ = u.current, V = $ && $.offsetHeight ? $.offsetTop + $.offsetHeight - parseFloat(getComputedStyle($).paddingBottom) / 2 : 0;
        f.style.top = `${Math.max(0, V - S.scrollTop)}px`;
      }
    };
    I(), S.addEventListener("scroll", I);
    const w = new ResizeObserver(I);
    return w.observe(S), u.current && w.observe(u.current), () => {
      S.removeEventListener("scroll", I), w.disconnect();
    };
  }, [_, f, c, i]), l && c) {
    const S = Y.isValidElement(n) ? n.props.title : void 0, I = S != null ? /* @__PURE__ */ a(He, { title: S }) : void 0;
    return /* @__PURE__ */ a(
      Fe,
      {
        isOpen: e,
        onClose: t,
        header: I,
        footer: r,
        isOverlayCloseEnabled: o,
        className: s,
        children: i
      }
    );
  }
  if (_ === "hidden") return null;
  const N = Y.isValidElement(n) ? n.props.title : void 0, b = ["modal", s].filter(Boolean).join(" "), y = [
    "modal__header",
    v ? "modal__header--compact" : ""
  ].filter(Boolean).join(" "), x = [
    "modal__panel",
    c ? _ === "in" ? "animate-slide-right-in" : "animate-slide-right-out" : _ === "in" ? "animate-popup-in" : "animate-popup-out"
  ].join(" "), C = [
    "modal__overlay",
    _ === "in" ? "animate-overlay-in" : "animate-overlay-out"
  ].join(" ");
  return /* @__PURE__ */ m("div", { className: b, children: [
    /* @__PURE__ */ a(
      "button",
      {
        type: "button",
        className: C,
        "aria-label": "Закрыть модальное окно",
        onClick: () => {
          o && (t == null || t());
        }
      }
    ),
    /* @__PURE__ */ m("aside", { className: x, role: "dialog", "aria-modal": "true", children: [
      n && /* @__PURE__ */ a("div", { className: y, children: n }),
      /* @__PURE__ */ a("div", { className: "modal__viewport", children: /* @__PURE__ */ m(Se.Provider, { value: f, children: [
        /* @__PURE__ */ a("div", { ref: d, className: "modal__content ds-scroll-area", children: /* @__PURE__ */ m("div", { className: "modal__content-inner", children: [
          N && /* @__PURE__ */ a("div", { ref: u, className: "modal__content-title ts-600-2xl", children: N }),
          i
        ] }) }),
        /* @__PURE__ */ a("div", { ref: h, className: "alert-layer" })
      ] }) }),
      r && /* @__PURE__ */ a("div", { className: "modal__footer", children: r })
    ] })
  ] });
}, Ot = ({
  title: e,
  leftAccessory: t,
  hasDefaultBackArrow: n = !1,
  onLeftAccessoryClick: r,
  onClose: i,
  variant: s = "default",
  className: o = ""
}) => {
  if (s === "empty")
    return /* @__PURE__ */ a("div", { className: ["modal-header", "modal-header--empty", o].filter(Boolean).join(" ") });
  const l = ["modal-header", o].filter(Boolean).join(" "), c = t ?? (n ? /* @__PURE__ */ a("span", { className: "modal-header__icon ds-icon ds-icon--24", "aria-hidden": "true", children: /* @__PURE__ */ a(we, {}) }) : null), d = (u, f, h) => u ? f ? /* @__PURE__ */ a(
    "button",
    {
      type: "button",
      className: "modal-header__side modal-header__control hoverOpacity",
      onClick: f,
      "aria-label": h,
      children: u
    }
  ) : /* @__PURE__ */ a("div", { className: "modal-header__side", children: u }) : /* @__PURE__ */ a("div", { className: "modal-header__side modal-header__side--empty" });
  return /* @__PURE__ */ a("div", { className: l, children: /* @__PURE__ */ m("div", { className: "modal-header__navigation", children: [
    d(c, r, "Открыть предыдущее действие"),
    /* @__PURE__ */ a("div", { className: "modal-header__center", children: typeof e > "u" ? null : /* @__PURE__ */ a("div", { className: "modal-header__title modal-header__title--compact ts-500-m", children: e }) }),
    d(
      /* @__PURE__ */ a("span", { className: "modal-header__icon ds-icon ds-icon--24", "aria-hidden": "true", children: /* @__PURE__ */ a(Ae, {}) }),
      i,
      "Закрыть модальное окно"
    )
  ] }) });
}, Pt = ({
  layout: e = "1-button",
  description: t,
  primaryAction: n,
  secondaryAction: r,
  className: i = ""
}) => {
  if (e === "empty")
    return /* @__PURE__ */ a("div", { className: ["modal-footer", "modal-footer--empty", i].filter(Boolean).join(" ") });
  const s = [
    "modal-footer",
    e === "2-horizontal-buttons" ? "modal-footer--row" : "modal-footer--column",
    i
  ].filter(Boolean).join(" "), o = [
    "modal-footer__buttons",
    e === "2-horizontal-buttons" ? "modal-footer__buttons--row" : "modal-footer__buttons--column"
  ].join(" ");
  return /* @__PURE__ */ m("div", { className: s, children: [
    t && /* @__PURE__ */ a("div", { className: "modal-footer__description ts-400-s", children: t }),
    /* @__PURE__ */ m("div", { className: o, children: [
      r && e !== "1-button" && /* @__PURE__ */ a(
        ne,
        {
          variant: r.isSelected ? "primary" : "secondary",
          isDisabled: r.isDisabled,
          isLoading: r.isLoading,
          onClick: r.onClick,
          className: "modal-footer__button",
          children: r.label
        }
      ),
      n && /* @__PURE__ */ a(
        ne,
        {
          variant: n.isSelected ? "primary" : "secondary",
          isDisabled: n.isDisabled,
          isLoading: n.isLoading,
          onClick: n.onClick,
          className: "modal-footer__button",
          children: n.label
        }
      )
    ] })
  ] });
}, At = ({
  title: e,
  description: t,
  icon: n,
  size: r = "l",
  isLoading: i = !1,
  onClick: s,
  className: o = ""
}) => {
  const l = [
    "link-cell",
    `link-cell--${r}`,
    t ? "link-cell--has-description" : "",
    s ? "link-cell--interactive" : "",
    o
  ].filter(Boolean).join(" "), c = r === "l" ? "ds-icon--30" : "ds-icon--24", d = r === "l" ? "ts-500-l" : "ts-500-m";
  return /* @__PURE__ */ m(
    "div",
    {
      className: l,
      onClick: s,
      role: s ? "button" : void 0,
      tabIndex: s ? 0 : void 0,
      children: [
        /* @__PURE__ */ a("span", { className: `link-cell__icon ds-icon ${c}`, "aria-hidden": "true", children: n ?? (r === "l" ? /* @__PURE__ */ a(Oe, {}) : /* @__PURE__ */ a(le, {})) }),
        /* @__PURE__ */ m("div", { className: "link-cell__text", children: [
          /* @__PURE__ */ a("span", { className: `link-cell__title ${d}`, children: e }),
          t && /* @__PURE__ */ a("span", { className: "link-cell__description ts-400-s", children: t })
        ] }),
        i && /* @__PURE__ */ a(J, { className: "link-cell__spinner" })
      ]
    }
  );
}, Ft = {
  neutral: {
    avatarSurface: "var(--bg-brand-1)",
    avatarColor: "var(--primitive-brand)",
    icon: /* @__PURE__ */ a(qa, {})
  },
  error: {
    avatarSurface: "var(--bg-error-1)",
    avatarColor: "var(--primitive-error)",
    icon: /* @__PURE__ */ a(Ae, {})
  },
  success: {
    avatarSurface: "var(--bg-success-1)",
    avatarColor: "var(--primitive-success)",
    icon: /* @__PURE__ */ a(fa, {})
  }
}, pr = ({
  isOpen: e,
  onDone: t,
  state: n = "neutral",
  title: r,
  text: i,
  items: s = [],
  className: o = ""
}) => {
  const l = Ft[n], c = s.slice(0, 5);
  return /* @__PURE__ */ a(
    Rt,
    {
      isOpen: e,
      onClose: n === "error" ? t : void 0,
      isOverlayCloseEnabled: n === "error",
      className: ["flow-result-view__modal", o].filter(Boolean).join(" "),
      header: /* @__PURE__ */ a(Ot, { variant: "empty" }),
      footer: /* @__PURE__ */ a(
        Pt,
        {
          layout: "1-button",
          primaryAction: {
            label: n === "success" ? "Готово" : "Закрыть",
            isSelected: !0,
            onClick: t
          }
        }
      ),
      children: /* @__PURE__ */ m("div", { className: "flow-result-view", children: [
        /* @__PURE__ */ a(
          oe,
          {
            size: "l",
            shape: "superellipse",
            icon: l.icon,
            style: {
              "--avatar-surface": l.avatarSurface,
              "--avatar-color": l.avatarColor
            }
          }
        ),
        /* @__PURE__ */ m("div", { className: "flow-result-view__content", children: [
          /* @__PURE__ */ a("h2", { className: "flow-result-view__title ts-600-4xl", children: r }),
          /* @__PURE__ */ a("div", { className: "flow-result-view__text ts-400-m", children: i }),
          c.length > 0 && /* @__PURE__ */ a("div", { className: "flow-result-view__items", children: c.map((d, u) => /* @__PURE__ */ a(
            At,
            {
              title: d.title,
              description: d.description,
              icon: d.icon,
              isLoading: d.isLoading,
              onClick: d.onClick
            },
            u
          )) })
        ] })
      ] })
    }
  );
}, vr = ({
  children: e,
  title: t,
  subtitle: n,
  description: r,
  errorMessage: i,
  left: s,
  right: o,
  variant: l = "single",
  className: c = "",
  isError: d = !1
}) => {
  const u = d && (l === "single" || l === "stack-bottom"), f = [
    "form-cell",
    `form-cell--${l}`,
    c
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("div", { className: f, children: [
    /* @__PURE__ */ m("div", { className: "form-cell__content", children: [
      /* @__PURE__ */ m("div", { className: "form-cell__main", children: [
        s && /* @__PURE__ */ a("div", { className: "form-cell__left", children: s }),
        /* @__PURE__ */ m("div", { className: `form-cell__text ${n || r ? "form-cell__text--dual" : ""}`, children: [
          n && /* @__PURE__ */ a("p", { className: "form-cell__subtitle ts-400-s", children: n }),
          /* @__PURE__ */ a("p", { className: "form-cell__title ts-400-m", children: t }),
          r && /* @__PURE__ */ a("p", { className: "form-cell__description ts-400-s", children: r })
        ] })
      ] }),
      o && /* @__PURE__ */ a("div", { className: "form-cell__right", children: /* @__PURE__ */ a("div", { className: "form-cell__control", children: o }) })
    ] }),
    u && /* @__PURE__ */ m("div", { className: "form-cell__error", children: [
      /* @__PURE__ */ a("div", { className: "form-cell__error-divider", "aria-hidden": "true" }),
      /* @__PURE__ */ a("p", { className: "form-cell__error-message ts-400-s", children: i })
    ] }),
    e
  ] });
}, _r = ({
  children: e,
  icon: t,
  variant: n = "primary",
  isDisabled: r = !1,
  isLoading: i = !1,
  onClick: s
}) => {
  const o = [
    "header-button",
    `header-button--${n}`,
    r ? "is-disabled" : "",
    i ? "is-loading" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      className: o,
      type: "button",
      disabled: r || i,
      onClick: s,
      children: [
        i && /* @__PURE__ */ a(J, { className: "header-button__spinner" }),
        t && /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m header-button__icon", children: t }),
        /* @__PURE__ */ a("span", { className: "header-button__label ts-500-s", children: e })
      ]
    }
  );
};
function We(e, t) {
  var n = {};
  for (var r in e)
    Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++)
      t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
  return n;
}
var pe;
(function(e) {
  e.event = "event", e.props = "prop";
})(pe || (pe = {}));
function ae() {
}
function Ht(e) {
  var t, n = void 0;
  return function() {
    for (var r = [], i = arguments.length; i--; ) r[i] = arguments[i];
    return t && r.length === t.length && r.every(function(s, o) {
      return s === t[o];
    }) || (t = r, n = e.apply(void 0, r)), n;
  };
}
function ue(e) {
  return !!(e || "").match(/\d/);
}
function te(e) {
  return e == null;
}
function zt(e) {
  return typeof e == "number" && isNaN(e);
}
function ya(e) {
  return te(e) || zt(e) || typeof e == "number" && !isFinite(e);
}
function xa(e) {
  return e.replace(/[-[\]/{}()*+?.\\^$|]/g, "\\$&");
}
function Kt(e) {
  switch (e) {
    case "lakh":
      return /(\d+?)(?=(\d\d)+(\d)(?!\d))(\.\d+)?/g;
    case "wan":
      return /(\d)(?=(\d{4})+(?!\d))/g;
    case "thousand":
    default:
      return /(\d)(?=(\d{3})+(?!\d))/g;
  }
}
function Wt(e, t, n) {
  var r = Kt(n), i = e.search(/[1-9]/);
  return i = i === -1 ? e.length : i, e.substring(0, i) + e.substring(i, e.length).replace(r, "$1" + t);
}
function na(e) {
  var t = O(e);
  t.current = e;
  var n = O(function() {
    for (var r = [], i = arguments.length; i--; ) r[i] = arguments[i];
    return t.current.apply(t, r);
  });
  return n.current;
}
function Ze(e, t) {
  t === void 0 && (t = !0);
  var n = e[0] === "-", r = n && t;
  e = e.replace("-", "");
  var i = e.split("."), s = i[0], o = i[1] || "";
  return {
    beforeDecimal: s,
    afterDecimal: o,
    hasNegation: n,
    addNegation: r
  };
}
function Zt(e) {
  if (!e)
    return e;
  var t = e[0] === "-";
  t && (e = e.substring(1, e.length));
  var n = e.split("."), r = n[0].replace(/^0+/, "") || "0", i = n[1] || "";
  return (t ? "-" : "") + r + (i ? "." + i : "");
}
function wa(e, t, n) {
  for (var r = "", i = n ? "0" : "", s = 0; s <= t - 1; s++)
    r += e[s] || i;
  return r;
}
function ra(e, t) {
  return Array(t + 1).join(e);
}
function Ca(e) {
  var t = e + "", n = t[0] === "-" ? "-" : "";
  n && (t = t.substring(1));
  var r = t.split(/[eE]/g), i = r[0], s = r[1];
  if (s = Number(s), !s)
    return n + i;
  i = i.replace(".", "");
  var o = 1 + s, l = i.length;
  return o < 0 ? i = "0." + ra("0", Math.abs(o)) + i : o >= l ? i = i + ra("0", o - l) : i = (i.substring(0, o) || "0") + "." + i.substring(o), n + i;
}
function ia(e, t, n) {
  if (["", "-"].indexOf(e) !== -1)
    return e;
  var r = (e.indexOf(".") !== -1 || n) && t, i = Ze(e), s = i.beforeDecimal, o = i.afterDecimal, l = i.hasNegation, c = parseFloat("0." + (o || "0")), d = o.length <= t ? "0." + o : c.toFixed(t), u = d.split("."), f = s;
  s && Number(u[0]) && (f = s.split("").reverse().reduce(function(_, g, N) {
    return _.length > N ? (Number(_[0]) + Number(g)).toString() + _.substring(1, _.length) : g + _;
  }, u[0]));
  var h = wa(u[1] || "", t, n), v = l ? "-" : "", p = r ? "." : "";
  return "" + v + f + p + h;
}
function se(e, t) {
  if (e.value = e.value, e !== null) {
    if (e.createTextRange) {
      var n = e.createTextRange();
      return n.move("character", t), n.select(), !0;
    }
    return e.selectionStart || e.selectionStart === 0 ? (e.focus(), e.setSelectionRange(t, t), !0) : (e.focus(), !1);
  }
}
var ka = Ht(function(e, t) {
  for (var n = 0, r = 0, i = e.length, s = t.length; e[n] === t[n] && n < i; )
    n++;
  for (; e[i - 1 - r] === t[s - 1 - r] && s - r > n && i - r > n; )
    r++;
  return {
    from: { start: n, end: i - r },
    to: { start: n, end: s - r }
  };
}), Gt = function(e, t) {
  var n = Math.min(e.selectionStart, t);
  return {
    from: { start: n, end: e.selectionEnd },
    to: { start: n, end: t }
  };
};
function qt(e, t, n) {
  return Math.min(Math.max(e, t), n);
}
function Ee(e) {
  return Math.max(e.selectionStart, e.selectionEnd);
}
function Ut() {
  return typeof navigator < "u" && !(navigator.platform && /iPhone|iPod/.test(navigator.platform));
}
function Sa(e) {
  return {
    from: {
      start: 0,
      end: 0
    },
    to: {
      start: 0,
      end: e.length
    },
    lastValue: ""
  };
}
function Ba(e, t) {
  return e === void 0 && (e = " "), typeof e == "string" ? e : e[t] || " ";
}
function Xt(e) {
  var t = e.currentValue, n = e.formattedValue, r = e.currentValueIndex, i = e.formattedValueIndex;
  return t[r] === n[i];
}
function Yt(e, t, n, r, i, s, o) {
  o === void 0 && (o = Xt);
  var l = i.findIndex(function(x) {
    return x;
  }), c = e.slice(0, l);
  !t && !n.startsWith(c) && (t = c, n = c + n, r = r + c.length);
  for (var d = n.length, u = e.length, f = {}, h = new Array(d), v = 0; v < d; v++) {
    h[v] = -1;
    for (var p = 0, _ = u; p < _; p++) {
      var g = o({
        currentValue: n,
        lastValue: t,
        formattedValue: e,
        currentValueIndex: v,
        formattedValueIndex: p
      });
      if (g && f[p] !== !0) {
        h[v] = p, f[p] = !0;
        break;
      }
    }
  }
  for (var N = r; N < d && (h[N] === -1 || !s(n[N])); )
    N++;
  var b = N === d || h[N] === -1 ? u : h[N];
  for (N = r - 1; N > 0 && h[N] === -1; )
    N--;
  var y = N === -1 || h[N] === -1 ? 0 : h[N] + 1;
  return y > b ? b : r - y < b - r ? y : b;
}
function Ce(e, t, n, r) {
  var i = e.length;
  if (t = qt(t, 0, i), r === "left") {
    for (; t >= 0 && !n[t]; )
      t--;
    t === -1 && (t = n.indexOf(!0));
  } else {
    for (; t <= i && !n[t]; )
      t++;
    t > i && (t = n.lastIndexOf(!0));
  }
  return t === -1 && (t = i), t;
}
function Qt(e) {
  for (var t = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), n = 0, r = t.length; n < r; n++)
    t[n] = !!(ue(e[n]) || ue(e[n - 1]));
  return t;
}
function $a(e, t, n, r, i, s) {
  s === void 0 && (s = ae);
  var o = na(function(p, _) {
    var g, N;
    return ya(p) ? (N = "", g = "") : typeof p == "number" || _ ? (N = typeof p == "number" ? Ca(p) : p, g = r(N)) : (N = i(p, void 0), g = r(N)), { formattedValue: g, numAsString: N };
  }), l = R(function() {
    return o(te(e) ? t : e, n);
  }), c = l[0], d = l[1], u = na(function(p, _) {
    p.formattedValue !== c.formattedValue && d({
      formattedValue: p.formattedValue,
      numAsString: p.value
    }), s(p, _);
  }), f = e, h = n;
  te(e) && (f = c.numAsString, h = !0);
  var v = o(f, h);
  return Fa(function() {
    d(v);
  }, [v.formattedValue]), M(function() {
    if (!te(t) && te(e) && c.formattedValue !== "") {
      var p = parseFloat(c.numAsString);
      u({
        formattedValue: c.formattedValue,
        value: c.numAsString,
        floatValue: isNaN(p) ? void 0 : p
      }, { event: void 0, source: pe.props });
    }
  }, []), [c, u];
}
function Jt(e) {
  return e.replace(/[^0-9]/g, "");
}
function en(e) {
  return e;
}
function Ta(e) {
  var t = e.type;
  t === void 0 && (t = "text");
  var n = e.displayType;
  n === void 0 && (n = "input");
  var r = e.customInput, i = e.renderText, s = e.getInputRef, o = e.format;
  o === void 0 && (o = en);
  var l = e.removeFormatting;
  l === void 0 && (l = Jt);
  var c = e.defaultValue, d = e.valueIsNumericString, u = e.onValueChange, f = e.isAllowed, h = e.onChange;
  h === void 0 && (h = ae);
  var v = e.onKeyDown;
  v === void 0 && (v = ae);
  var p = e.onMouseUp;
  p === void 0 && (p = ae);
  var _ = e.onFocus;
  _ === void 0 && (_ = ae);
  var g = e.onBlur;
  g === void 0 && (g = ae);
  var N = e.value, b = e.getCaretBoundary;
  b === void 0 && (b = Qt);
  var y = e.isValidInputCharacter;
  y === void 0 && (y = ue);
  var x = e.isCharacterSame, C = We(e, ["type", "displayType", "customInput", "renderText", "getInputRef", "format", "removeFormatting", "defaultValue", "valueIsNumericString", "onValueChange", "isAllowed", "onChange", "onKeyDown", "onMouseUp", "onFocus", "onBlur", "value", "getCaretBoundary", "isValidInputCharacter", "isCharacterSame"]), S = $a(N, c, !!d, o, l, u), I = S[0], w = I.formattedValue, $ = I.numAsString, V = S[1], P = O(), Z = O({ formattedValue: w, numAsString: $ }), T = function(k, B) {
    Z.current = { formattedValue: k.formattedValue, numAsString: k.value }, V(k, B);
  }, z = R(!1), q = z[0], j = z[1], D = O(null), A = O({
    setCaretTimeout: null,
    focusTimeout: null
  });
  M(function() {
    return j(!0), function() {
      clearTimeout(A.current.setCaretTimeout), clearTimeout(A.current.focusTimeout);
    };
  }, []);
  var K = o, G = function(k, B) {
    var E = parseFloat(B);
    return {
      formattedValue: k,
      value: B,
      floatValue: isNaN(E) ? void 0 : E
    };
  }, W = function(k, B, E) {
    k.selectionStart === 0 && k.selectionEnd === k.value.length || (se(k, B), A.current.setCaretTimeout = setTimeout(function() {
      k.value === E && k.selectionStart !== B && se(k, B);
    }, 0));
  }, U = function(k, B, E) {
    return Ce(k, B, b(k), E);
  }, me = function(k, B, E) {
    var F = b(B), X = Yt(B, w, k, E, F, y, x);
    return X = Ce(B, X, F), X;
  }, $e = function(k) {
    var B = k.formattedValue;
    B === void 0 && (B = "");
    var E = k.input, F = k.source, X = k.event, H = k.numAsString, L;
    if (E) {
      var ee = k.inputValue || E.value, re = Ee(E);
      E.value = B, L = me(ee, B, re), L !== void 0 && W(E, L, B);
    }
    B !== w && T(G(B, H), { event: X, source: F });
  };
  M(function() {
    var k = Z.current, B = k.formattedValue, E = k.numAsString;
    (w !== B || $ !== E) && T(G(w, $), {
      event: void 0,
      source: pe.props
    });
  }, [w, $]);
  var ve = D.current ? Ee(D.current) : void 0, be = typeof window < "u" ? ke : M;
  be(function() {
    var k = D.current;
    if (w !== Z.current.formattedValue && k) {
      var B = me(Z.current.formattedValue, w, ve);
      k.value = w, W(k, B, w);
    }
  }, [w]);
  var Te = function(k, B, E) {
    var F = B.target, X = P.current ? Gt(P.current, F.selectionEnd) : ka(w, k), H = Object.assign(Object.assign({}, X), { lastValue: w }), L = l(k, H), ee = K(L);
    if (L = l(ee, void 0), f && !f(G(ee, L))) {
      var re = B.target, ie = Ee(re), je = me(k, w, ie);
      return re.value = w, W(re, je, w), !1;
    }
    return $e({
      formattedValue: ee,
      numAsString: L,
      inputValue: k,
      event: B,
      source: E,
      input: B.target
    }), !0;
  }, Ie = function(k, B) {
    B === void 0 && (B = 0);
    var E = k.selectionStart, F = k.selectionEnd;
    P.current = { selectionStart: E, selectionEnd: F + B };
  }, ja = function(k) {
    var B = k.target, E = B.value, F = Te(E, k, pe.event);
    F && h(k), P.current = void 0;
  }, Da = function(k) {
    var B = k.target, E = k.key, F = B.selectionStart, X = B.selectionEnd, H = B.value;
    H === void 0 && (H = "");
    var L;
    E === "ArrowLeft" || E === "Backspace" ? L = Math.max(F - 1, 0) : E === "ArrowRight" ? L = Math.min(F + 1, H.length) : E === "Delete" && (L = F);
    var ee = 0;
    E === "Delete" && F === X && (ee = 1);
    var re = E === "ArrowLeft" || E === "ArrowRight";
    if (L === void 0 || F !== X && !re) {
      v(k), Ie(B, ee);
      return;
    }
    var ie = L;
    if (re) {
      var je = E === "ArrowLeft" ? "left" : "right";
      ie = U(H, L, je), ie !== L && k.preventDefault();
    } else E === "Delete" && !y(H[L]) ? ie = U(H, L, "right") : E === "Backspace" && !y(H[L]) && (ie = U(H, L, "left"));
    ie !== L && W(B, ie, H), v(k), Ie(B, ee);
  }, Ea = function(k) {
    var B = k.target, E = function() {
      var F = B.selectionStart, X = B.selectionEnd, H = B.value;
      if (H === void 0 && (H = ""), F === X) {
        var L = U(H, F);
        L !== F && W(B, L, H);
      }
    };
    E(), requestAnimationFrame(function() {
      E();
    }), p(k), Ie(B);
  }, Va = function(k) {
    k.persist && k.persist();
    var B = k.target, E = k.currentTarget;
    D.current = B, A.current.focusTimeout = setTimeout(function() {
      var F = B.selectionStart, X = B.selectionEnd, H = B.value;
      H === void 0 && (H = "");
      var L = U(H, F);
      L !== F && !(F === 0 && X === H.length) && W(B, L, H), _(Object.assign(Object.assign({}, k), { currentTarget: E }));
    }, 0);
  }, Ma = function(k) {
    D.current = null, clearTimeout(A.current.focusTimeout), clearTimeout(A.current.setCaretTimeout), g(k);
  }, La = q && Ut() ? "numeric" : void 0, Ge = Object.assign({ inputMode: La }, C, {
    type: t,
    value: w,
    onChange: ja,
    onKeyDown: Da,
    onMouseUp: Ea,
    onFocus: Va,
    onBlur: Ma
  });
  if (n === "text")
    return i ? Y.createElement(Y.Fragment, null, i(w, C) || null) : Y.createElement("span", Object.assign({}, C, { ref: s }), w);
  if (r) {
    var Ra = r;
    return Y.createElement(Ra, Object.assign({}, Ge, { ref: s }));
  }
  return Y.createElement("input", Object.assign({}, Ge, { ref: s }));
}
function sa(e, t) {
  var n = t.decimalScale, r = t.fixedDecimalScale, i = t.prefix;
  i === void 0 && (i = "");
  var s = t.suffix;
  s === void 0 && (s = "");
  var o = t.allowNegative, l = t.thousandsGroupStyle;
  if (l === void 0 && (l = "thousand"), e === "" || e === "-")
    return e;
  var c = Be(t), d = c.thousandSeparator, u = c.decimalSeparator, f = n !== 0 && e.indexOf(".") !== -1 || n && r, h = Ze(e, o), v = h.beforeDecimal, p = h.afterDecimal, _ = h.addNegation;
  return n !== void 0 && (p = wa(p, n, !!r)), d && (v = Wt(v, d, l)), i && (v = i + v), s && (p = p + s), _ && (v = "-" + v), e = v + (f && u || "") + p, e;
}
function Be(e) {
  var t = e.decimalSeparator;
  t === void 0 && (t = ".");
  var n = e.thousandSeparator, r = e.allowedDecimalSeparators;
  return n === !0 && (n = ","), r || (r = [t, "."]), {
    decimalSeparator: t,
    thousandSeparator: n,
    allowedDecimalSeparators: r
  };
}
function an(e, t) {
  e === void 0 && (e = "");
  var n = new RegExp("(-)"), r = new RegExp("(-)(.)*(-)"), i = n.test(e), s = r.test(e);
  return e = e.replace(/-/g, ""), i && !s && t && (e = "-" + e), e;
}
function tn(e, t) {
  return new RegExp("(^-)|[0-9]|" + xa(e), "g");
}
function nn(e, t, n) {
  return e === "" ? !0 : !(t != null && t.match(/\d/)) && !(n != null && n.match(/\d/)) && typeof e == "string" && !isNaN(Number(e));
}
function rn(e, t, n) {
  var r;
  t === void 0 && (t = Sa(e));
  var i = n.allowNegative, s = n.prefix;
  s === void 0 && (s = "");
  var o = n.suffix;
  o === void 0 && (o = "");
  var l = n.decimalScale, c = t.from, d = t.to, u = d.start, f = d.end, h = Be(n), v = h.allowedDecimalSeparators, p = h.decimalSeparator, _ = e[f] === p;
  if (ue(e) && (e === s || e === o) && t.lastValue === "")
    return e;
  if (f - u === 1 && v.indexOf(e[u]) !== -1) {
    var g = l === 0 ? "" : p;
    e = e.substring(0, u) + g + e.substring(u + 1, e.length);
  }
  var N = function(D, A, K) {
    var G = !1, W = !1;
    s.startsWith("-") ? G = !1 : D.startsWith("--") ? (G = !1, W = !0) : o.startsWith("-") && D.length === o.length ? G = !1 : D[0] === "-" && (G = !0);
    var U = G ? 1 : 0;
    return W && (U = 2), U && (D = D.substring(U), A -= U, K -= U), { value: D, start: A, end: K, hasNegation: G };
  }, b = N(e, u, f), y = b.hasNegation;
  r = b, e = r.value, u = r.start, f = r.end;
  var x = N(t.lastValue, c.start, c.end), C = x.start, S = x.end, I = x.value, w = e.substring(u, f);
  e.length && I.length && (C > I.length - o.length || S < s.length) && !(w && o.startsWith(w)) && (e = I);
  var $ = 0;
  e.startsWith(s) ? $ += s.length : u < s.length && ($ = u), e = e.substring($), f -= $;
  var V = e.length, P = e.length - o.length;
  e.endsWith(o) ? V = P : (f > P || f > e.length - o.length) && (V = f), e = e.substring(0, V), e = an(y ? "-" + e : e, i), e = (e.match(tn(p)) || []).join("");
  var Z = e.indexOf(p);
  e = e.replace(new RegExp(xa(p), "g"), function(D, A) {
    return A === Z ? "." : "";
  });
  var T = Ze(e, i), z = T.beforeDecimal, q = T.afterDecimal, j = T.addNegation;
  return d.end - d.start < c.end - c.start && z === "" && _ && !parseFloat(q) && (e = j ? "-" : ""), e;
}
function sn(e, t) {
  var n = t.prefix;
  n === void 0 && (n = "");
  var r = t.suffix;
  r === void 0 && (r = "");
  var i = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), s = e[0] === "-";
  i.fill(!1, 0, Math.min(n.length + (s ? 1 : 0), e.length));
  var o = e.length;
  return i.fill(!1, o - r.length + 1, o + 1), i;
}
function on(e) {
  var t = Be(e), n = t.thousandSeparator, r = t.decimalSeparator, i = e.prefix;
  i === void 0 && (i = "");
  var s = e.allowNegative;
  if (s === void 0 && (s = !0), n === r)
    throw new Error(`
        Decimal separator can't be same as thousand separator.
        thousandSeparator: ` + n + ` (thousandSeparator = {true} is same as thousandSeparator = ",")
        decimalSeparator: ` + r + ` (default value for decimalSeparator is .)
     `);
  return i.startsWith("-") && s && (console.error(`
      Prefix can't start with '-' when allowNegative is true.
      prefix: ` + i + `
      allowNegative: ` + s + `
    `), s = !1), Object.assign(Object.assign({}, e), { allowNegative: s });
}
function ln(e) {
  e = on(e), e.decimalSeparator, e.allowedDecimalSeparators, e.thousandsGroupStyle;
  var t = e.suffix, n = e.allowNegative, r = e.allowLeadingZeros, i = e.onKeyDown;
  i === void 0 && (i = ae);
  var s = e.onBlur;
  s === void 0 && (s = ae);
  var o = e.thousandSeparator, l = e.decimalScale, c = e.fixedDecimalScale, d = e.prefix;
  d === void 0 && (d = "");
  var u = e.defaultValue, f = e.value, h = e.valueIsNumericString, v = e.onValueChange, p = We(e, ["decimalSeparator", "allowedDecimalSeparators", "thousandsGroupStyle", "suffix", "allowNegative", "allowLeadingZeros", "onKeyDown", "onBlur", "thousandSeparator", "decimalScale", "fixedDecimalScale", "prefix", "defaultValue", "value", "valueIsNumericString", "onValueChange"]), _ = Be(e), g = _.decimalSeparator, N = _.allowedDecimalSeparators, b = function(j) {
    return sa(j, e);
  }, y = function(j, D) {
    return rn(j, D, e);
  }, x = te(f) ? u : f, C = h ?? nn(x, d, t);
  te(f) ? te(u) || (C = C || typeof u == "number") : C = C || typeof f == "number";
  var S = function(j) {
    return ya(j) ? j : (typeof j == "number" && (j = Ca(j)), C && typeof l == "number" ? ia(j, l, !!c) : j);
  }, I = $a(S(f), S(u), !!C, b, y, v), w = I[0], $ = w.numAsString, V = w.formattedValue, P = I[1], Z = function(j) {
    var D = j.target, A = j.key, K = D.selectionStart, G = D.selectionEnd, W = D.value;
    if (W === void 0 && (W = ""), (A === "Backspace" || A === "Delete") && G < d.length && W !== "-") {
      j.preventDefault();
      return;
    }
    if (K !== G) {
      i(j);
      return;
    }
    A === "Backspace" && W[0] === "-" && K === d.length + 1 && n && se(D, 1), l && c && (A === "Backspace" && W[K - 1] === g ? (se(D, K - 1), j.preventDefault()) : A === "Delete" && W[K] === g && j.preventDefault()), N != null && N.includes(A) && W[K] === g && se(D, K + 1);
    var U = o === !0 ? "," : o;
    A === "Backspace" && W[K - 1] === U && se(D, K - 1), A === "Delete" && W[K] === U && se(D, K + 1), i(j);
  }, T = function(j) {
    var D = $;
    if (D.match(/\d/g) || (D = ""), r || (D = Zt(D)), c && l && (D = ia(D, l, c)), D !== $) {
      var A = sa(D, e);
      P({
        formattedValue: A,
        value: D,
        floatValue: parseFloat(D)
      }, {
        event: j,
        source: pe.event
      });
    }
    s(j);
  }, z = function(j) {
    return j === g ? !0 : ue(j);
  }, q = function(j) {
    var D = j.currentValue, A = j.lastValue, K = j.formattedValue, G = j.currentValueIndex, W = j.formattedValueIndex, U = D[G], me = K[W], $e = ka(A, D), ve = $e.to, be = function(Te) {
      return y(Te).indexOf(".") + d.length;
    };
    return f === 0 && c && l && D[ve.start] === g && be(D) < G && be(K) > W ? !1 : G >= ve.start && G < ve.end && N && N.includes(U) && me === g ? !0 : U === me;
  };
  return Object.assign(Object.assign({}, p), {
    value: V,
    valueIsNumericString: !1,
    isValidInputCharacter: z,
    isCharacterSame: q,
    onValueChange: P,
    format: b,
    removeFormatting: y,
    getCaretBoundary: function(j) {
      return sn(j, e);
    },
    onKeyDown: Z,
    onBlur: T
  });
}
function cn(e) {
  var t = ln(e);
  return Y.createElement(Ta, Object.assign({}, t));
}
function dn(e, t) {
  var n = t.format, r = t.allowEmptyFormatting, i = t.mask, s = t.patternChar;
  if (s === void 0 && (s = "#"), e === "" && !r)
    return "";
  for (var o = 0, l = n.split(""), c = 0, d = n.length; c < d; c++)
    n[c] === s && (l[c] = e[o] || Ba(i, o), o += 1);
  return l.join("");
}
function un(e, t, n) {
  t === void 0 && (t = Sa(e));
  var r = n.format, i = n.patternChar;
  i === void 0 && (i = "#");
  var s = t.from, o = t.to, l = t.lastValue;
  l === void 0 && (l = "");
  var c = function(g) {
    return r[g] === i;
  }, d = function(g, N) {
    for (var b = "", y = 0; y < g.length; y++)
      c(N + y) && ue(g[y]) && (b += g[y]);
    return b;
  }, u = function(g) {
    return g.replace(/[^0-9]/g, "");
  };
  if (!r.match(/\d/))
    return u(e);
  if ((l === "" || s.end - s.start === l.length) && e.length === r.length) {
    for (var f = "", h = 0; h < e.length; h++)
      if (c(h))
        ue(e[h]) && (f += e[h]);
      else if (e[h] !== r[h])
        return u(e);
    return f;
  }
  var v = l.substring(0, s.start), p = e.substring(o.start, o.end), _ = l.substring(s.end);
  return "" + d(v, 0) + u(p) + d(_, s.end);
}
function mn(e, t) {
  var n = t.format, r = t.mask, i = t.patternChar;
  i === void 0 && (i = "#");
  var s = Array.from({ length: e.length + 1 }).map(function() {
    return !0;
  }), o = 0, l = -1, c = {};
  n.split("").forEach(function(h, v) {
    var p = void 0;
    h === i && (o++, p = Ba(r, o - 1), l === -1 && e[v] === p && (l = v)), c[v] = p;
  });
  for (var d = function(h) {
    return n[h] === i && e[h] !== c[h];
  }, u = 0, f = s.length; u < f; u++)
    s[u] = u === l || d(u) || d(u - 1);
  return s[n.indexOf(i)] = !0, s;
}
function hn(e) {
  var t = e.mask;
  if (t) {
    var n = t === "string" ? t : t.toString();
    if (n.match(/\d/g))
      throw new Error("Mask " + t + " should not contain numeric character;");
  }
}
function fn(e, t) {
  return e === "" ? !0 : !(t != null && t.match(/\d/)) && typeof e == "string" && (!!e.match(/^\d+$/) || e === "");
}
function pn(e) {
  e.mask, e.allowEmptyFormatting;
  var t = e.format, n = e.inputMode;
  n === void 0 && (n = "numeric");
  var r = e.onKeyDown;
  r === void 0 && (r = ae);
  var i = e.patternChar;
  i === void 0 && (i = "#");
  var s = e.value, o = e.defaultValue, l = e.valueIsNumericString, c = We(e, ["mask", "allowEmptyFormatting", "format", "inputMode", "onKeyDown", "patternChar", "value", "defaultValue", "valueIsNumericString"]);
  hn(e);
  var d = function(p) {
    return mn(p, e);
  }, u = function(p) {
    var _ = p.key, g = p.target, N = g.selectionStart, b = g.selectionEnd, y = g.value;
    if (N !== b) {
      r(p);
      return;
    }
    var x = N;
    if (_ === "Backspace" || _ === "Delete") {
      var C = "right";
      if (_ === "Backspace") {
        for (; x > 0 && t[x - 1] !== i; )
          x--;
        C = "left";
      } else {
        for (var S = t.length; x < S && t[x] !== i; )
          x++;
        C = "right";
      }
      x = Ce(y, x, d(y), C);
    } else t[x] !== i && _ !== "ArrowLeft" && _ !== "ArrowRight" && (x = Ce(y, x + 1, d(y), "right"));
    x !== N && se(g, x), r(p);
  }, f = te(s) ? o : s, h = l ?? fn(f, t), v = Object.assign(Object.assign({}, e), { valueIsNumericString: h });
  return Object.assign(Object.assign({}, c), {
    value: s,
    defaultValue: o,
    valueIsNumericString: h,
    inputMode: n,
    format: function(p) {
      return dn(p, v);
    },
    removeFormatting: function(p, _) {
      return un(p, _, v);
    },
    getCaretBoundary: d,
    onKeyDown: u
  });
}
function vn(e) {
  var t = pn(e);
  return Y.createElement(Ta, Object.assign({}, t));
}
const Ia = ({
  className: e,
  value: t,
  onValueChange: n,
  suffix: r,
  decimalScale: i = 0,
  allowNegative: s = !1,
  placeholder: o,
  disabled: l,
  inputRef: c
}) => /* @__PURE__ */ a(
  cn,
  {
    getInputRef: c,
    className: e,
    value: t ?? "",
    onValueChange: ({ floatValue: d }) => n == null ? void 0 : n(d ?? null),
    suffix: r,
    thousandSeparator: " ",
    decimalSeparator: ",",
    decimalScale: i,
    allowNegative: s,
    placeholder: o,
    disabled: l
  }
), _n = "+7 999 123-45-67", gn = ({
  className: e,
  value: t,
  onChange: n,
  placeholder: r = _n,
  disabled: i,
  inputRef: s
}) => {
  const o = (t ?? "").replace(/\D/g, ""), l = O(null), c = (u) => {
    l.current = u, typeof s == "function" ? s(u) : s && (s.current = u);
  }, d = () => {
    requestAnimationFrame(() => {
      setTimeout(() => {
        var u;
        return (u = l.current) == null ? void 0 : u.setSelectionRange(3, 3);
      }, 0);
    });
  };
  return /* @__PURE__ */ a(
    vn,
    {
      getInputRef: c,
      className: e,
      type: "tel",
      value: o,
      valueIsNumericString: !0,
      format: "+# ### ###-##-##",
      mask: "_",
      onValueChange: ({ value: u }) => {
        if (!o && u.length === 1 && (u === "7" || u === "8")) {
          n == null || n("+7"), d();
          return;
        }
        const f = u.startsWith("8") ? `7${u.slice(1)}` : u.startsWith("7") ? u : `7${u}`;
        n == null || n(u ? `+${f}` : "");
      },
      placeholder: r,
      disabled: i
    }
  );
}, oa = {
  number: { decimalScale: 0 },
  currency: { suffix: " ₽", decimalScale: 2 },
  percent: { suffix: " %", decimalScale: 2 }
}, gr = ({
  label: e,
  description: t,
  errorMessage: n,
  placeholder: r,
  type: i = "text",
  variant: s = "default",
  value: o,
  onChange: l,
  isDisabled: c = !1,
  isError: d = !1,
  left: u,
  right: f,
  hasHelpIcon: h = !1,
  helpText: v,
  format: p,
  suffix: _,
  decimalScale: g,
  allowNegative: N = !1,
  onValueChange: b
}) => {
  const y = d ? n : t, x = _ ?? (p && p !== "phone" ? oa[p].suffix : void 0), C = g ?? (p && p !== "phone" ? oa[p].decimalScale : 0), S = [
    "input",
    `input--${s}`,
    c ? "input--disabled" : "",
    d ? "input--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("label", { className: S, children: [
    /* @__PURE__ */ m("div", { className: "input__content", children: [
      u && /* @__PURE__ */ a("div", { className: "input__accessory", children: u }),
      /* @__PURE__ */ m("div", { className: "input__main", children: [
        e && /* @__PURE__ */ a("div", { className: "input__header", children: /* @__PURE__ */ m("div", { className: "input__header-main", children: [
          /* @__PURE__ */ a("p", { className: "input__title ts-500-s", children: e }),
          h && (v ? /* @__PURE__ */ a(Ke, { title: e, trigger: /* @__PURE__ */ a("span", { className: "input__help ds-icon", "aria-hidden": "true", onClick: (I) => I.stopPropagation(), onMouseDown: (I) => I.preventDefault(), children: /* @__PURE__ */ a(fe, {}) }), children: v }) : /* @__PURE__ */ a("span", { className: "input__help ds-icon hoverOpacity", "aria-hidden": "true", children: /* @__PURE__ */ a(fe, {}) }))
        ] }) }),
        p === "phone" ? /* @__PURE__ */ a(
          gn,
          {
            className: "input__field ts-400-m",
            value: o,
            onChange: l,
            placeholder: r,
            disabled: c
          }
        ) : p ? /* @__PURE__ */ a(
          Ia,
          {
            className: "input__field ts-400-m",
            value: o,
            onValueChange: b,
            suffix: x,
            decimalScale: C,
            allowNegative: N,
            placeholder: r,
            disabled: c
          }
        ) : /* @__PURE__ */ a(
          "input",
          {
            className: "input__field ts-400-m",
            type: i,
            placeholder: r,
            value: o,
            onChange: (I) => l == null ? void 0 : l(I.target.value),
            disabled: c
          }
        )
      ] }),
      f && /* @__PURE__ */ a("div", { className: "input__accessory", children: f })
    ] }),
    y && /* @__PURE__ */ m("div", { className: "input__meta", children: [
      /* @__PURE__ */ a("div", { className: "input__divider" }),
      /* @__PURE__ */ a("p", { className: "input__description ts-400-s", children: y })
    ] })
  ] });
}, Nn = ({
  variant: e = "percent",
  value: t,
  maxSteps: n = 5,
  progressColor: r = "var(--bg-brand)",
  trackColor: i = "var(--container-transparent-2)",
  className: s = "",
  ariaLabel: o
}) => {
  const l = e === "steps", c = Math.max(1, Math.floor(n)), d = Math.max(0, Math.min(Math.floor(t), c));
  let u = 0;
  return l ? u = Math.max(0, Math.min(d / c * 100, 100)) : u = Math.max(0, Math.min(t, 100)), /* @__PURE__ */ a(
    "div",
    {
      className: `ds-linear-progress ${s}`,
      role: "progressbar",
      "aria-valuenow": l ? d : Math.round(u),
      "aria-valuemin": 0,
      "aria-valuemax": l ? c : 100,
      "aria-label": o || (l ? `Progress: ${d} of ${c} steps` : `Progress: ${Math.round(u)}%`),
      children: l ? /* @__PURE__ */ a("div", { className: "ds-linear-progress__steps", "aria-hidden": "true", children: Array.from({ length: c }, (f, h) => /* @__PURE__ */ a(
        "div",
        {
          className: "ds-linear-progress__step",
          style: {
            backgroundColor: h < d ? r : i
          }
        },
        h
      )) }) : /* @__PURE__ */ m(Q, { children: [
        /* @__PURE__ */ a(
          "div",
          {
            className: "ds-linear-progress__track",
            style: { backgroundColor: i }
          }
        ),
        /* @__PURE__ */ a(
          "div",
          {
            className: "ds-linear-progress__fill",
            style: {
              width: `${u}%`,
              backgroundColor: r
            }
          }
        )
      ] })
    }
  );
}, bn = (e) => /* @__PURE__ */ m("svg", { width: "73", height: "35", viewBox: "0 0 73 35", fill: "none", xmlns: "http://www.w3.org/2000/svg", ...e, children: [
  /* @__PURE__ */ a("path", { d: "M52.2086 33.8315H48.4481V20.9498H52.2086V25.6194H53.1487C55.002 25.6194 55.6467 25.2973 56.8017 22.5868L57.5001 20.9498H61.1799V21.245L60.1592 23.7676C59.5414 25.2973 58.7088 26.505 57.8224 27.2296L61.5828 33.5363V33.8315H57.6344L54.4917 28.5715H52.2086V33.8315Z", fill: "currentColor" }),
  /* @__PURE__ */ a("path", { d: "M32.9981 20.9498H36.7586V25.351H41.4591V20.9498H45.2196V33.8315H41.4591V28.6251H36.7586V33.8315H32.9981V20.9498Z", fill: "currentColor" }),
  /* @__PURE__ */ a("path", { d: "M17.7848 21.1376C19.3696 20.7619 21.223 20.6545 22.4048 20.6545C28.0455 20.6545 29.5497 23.1504 29.496 25.8878V31.0673L30.839 31.0941V33.7778C30.2481 33.9388 29.6034 34.073 28.9588 34.073C27.374 34.073 26.5682 33.2411 26.3802 32.2213H26.1384C25.1715 33.5631 23.4524 34.1535 21.7871 34.1535C19.2085 34.1535 16.8179 32.758 16.8179 29.8059C16.8179 26.4782 19.88 25.6194 22.9152 25.6194H26.0041C25.9504 24.036 24.097 23.4724 22.0288 23.4724C20.7932 23.4724 19.2622 23.6871 18.1609 24.1165L17.7848 21.1376ZM20.5783 29.8059C20.5783 30.9599 21.3573 31.4162 22.6197 31.4162C24.6611 31.4162 26.0041 30.2622 26.0041 28.0615L23.6136 28.0347C21.3841 28.0347 20.5783 28.6251 20.5783 29.8059Z", fill: "currentColor" }),
  /* @__PURE__ */ a("path", { d: "M9.41993 19.4737C5.90122 19.7689 3.99413 20.9766 3.67181 24.1434H3.96727C4.98797 22.3721 6.78761 21.3791 9.12447 21.3791C12.294 21.3791 15.3292 23.3114 15.3292 27.7932C15.3292 32.0603 12.3209 34.2341 8.10377 34.2341C3.24204 34.2341 0.63658 31.0673 0.63658 25.512C0.63658 21.4865 1.92588 16.8169 9.41993 16.1996L13.9325 15.8239L13.9862 19.098L9.41993 19.4737ZM8.18435 31.0673C10.5212 31.0673 11.4613 29.6986 11.4613 27.7932C11.4613 25.7267 10.4138 24.5191 8.26494 24.5191C6.22354 24.5191 5.09541 25.5926 4.53134 26.6929C4.53134 29.2692 5.47145 31.0673 8.18435 31.0673Z", fill: "currentColor" }),
  /* @__PURE__ */ a("path", { d: "M59.9379 1.02741C61.5226 0.651691 63.376 0.544343 64.5578 0.544343C70.1985 0.544343 71.7027 3.04018 71.649 5.77755V10.9571L72.992 10.9839V13.6676C72.4011 13.8286 71.7564 13.9628 71.1118 13.9628C69.527 13.9628 68.7212 13.1309 68.5332 12.1111H68.2914C67.3245 13.4529 65.6054 14.0433 63.9401 14.0433C61.3615 14.0433 58.9709 12.6478 58.9709 9.69574C58.9709 6.36796 62.033 5.50918 65.0682 5.50918H68.1571C68.1034 3.9258 66.2501 3.36222 64.1818 3.36222C62.9462 3.36222 61.4152 3.57692 60.3139 4.00631L59.9379 1.02741ZM62.7313 9.69574C62.7313 10.8497 63.5103 11.306 64.7727 11.306C66.8141 11.306 68.1571 10.152 68.1571 7.95134L65.7666 7.92451C63.5371 7.92451 62.7313 8.51492 62.7313 9.69574Z", fill: "currentColor" }),
  /* @__PURE__ */ a("path", { d: "M48.6412 13.7213H44.8807V0.839555H48.6412V5.50919H49.5813C51.4347 5.50919 52.0793 5.18714 53.2343 2.47661L53.9327 0.839555H57.6125V1.13476L56.5919 3.65744C55.9741 5.18714 55.1414 6.39481 54.255 7.1194L58.0154 13.4261V13.7213H54.067L50.9243 8.46125H48.6412V13.7213Z", fill: "currentColor" }),
  /* @__PURE__ */ a("path", { d: "M37.901 0.839555H41.6614V13.7213H37.901V9.10534C36.8803 9.53473 35.6984 9.8031 34.4897 9.8031C31.6425 9.8031 29.3594 8.32707 29.3594 4.67724V0.839555H33.1198V4.70408C33.1198 5.8849 33.8719 6.87787 35.5104 6.87787C36.2625 6.87787 37.1489 6.66318 37.901 6.34113V0.839555Z", fill: "currentColor" }),
  /* @__PURE__ */ a("path", { d: "M20.5322 14.1507C16.5837 14.1507 13.2798 11.5743 13.2798 7.28042C13.2798 2.98651 16.5837 0.410156 20.5322 0.410156C24.4538 0.410156 27.7576 2.98651 27.7576 7.28042C27.7576 11.5743 24.4538 14.1507 20.5322 14.1507ZM20.5322 10.9839C22.6541 10.9839 23.8897 9.40054 23.8897 7.28042C23.8897 5.1603 22.6541 3.57692 20.5322 3.57692C18.3833 3.57692 17.1477 5.1603 17.1477 7.28042C17.1477 9.40054 18.3833 10.9839 20.5322 10.9839Z", fill: "currentColor" }),
  /* @__PURE__ */ a("path", { d: "M12.3477 0.839555V4.16734H8.10377V13.7213H4.34331V4.16734H0.0993652V0.839555H12.3477Z", fill: "currentColor" })
] }), Ve = ({
  isActive: e = !1,
  label: t,
  onClick: n
}) => {
  const r = [
    "sci-navigation-button",
    e ? "sci-navigation-button--selected" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a(
    "button",
    {
      className: r,
      type: "button",
      "aria-current": e ? "page" : void 0,
      onClick: n,
      children: /* @__PURE__ */ a("span", { className: "sci-navigation-button__label ts-500-m", children: t })
    }
  );
}, Me = ({ className: e = "" }) => /* @__PURE__ */ a("div", { className: `main-page-navigation-bar__notification-indicator ${e}`, "aria-hidden": "true", children: /* @__PURE__ */ a("div", { className: "main-page-navigation-bar__notification-dot" }) }), la = ({
  avatarUrl: e,
  avatarInitials: t,
  customer: n
}) => /* @__PURE__ */ a(
  oe,
  {
    className: "main-page-navigation-bar__avatar",
    size: 32,
    shape: "superellipse",
    imageUrl: e,
    label: e ? n : t
  }
), Nr = ({
  activeNavItem: e,
  className: t = "",
  customer: n = "ООО Ромашка",
  hasLive: r = !1,
  hasNewPush: i = !0,
  hasSelect: s = !0,
  hasSubscription: o = !0,
  hasTin: l = !0,
  isSecondLine: c = !1,
  tin: d = "ИНН 4827 1359 64",
  logoUrl: u,
  tochkaPlusUrl: f,
  avatarUrl: h,
  avatarInitials: v = "НО",
  onCustomerClick: p,
  onNotificationsClick: _,
  onGiftClick: g,
  onSettingsClick: N,
  onLogoutClick: b,
  onNavMainClick: y,
  onNavPaymentsClick: x,
  onNavServicesClick: C
}) => {
  const [S, I] = R(!1), w = [
    "main-page-navigation-bar",
    t
  ].filter(Boolean).join(" "), $ = () => {
    I(!S), p == null || p();
  };
  return /* @__PURE__ */ m("header", { className: w, children: [
    /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__desktop", children: [
      /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__content", children: [
        /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__logo-section", children: [
          u ? /* @__PURE__ */ a(
            "img",
            {
              src: u,
              alt: "Tochka Bank",
              className: "main-page-navigation-bar__logo",
              "aria-hidden": "true"
            }
          ) : /* @__PURE__ */ a(
            bn,
            {
              className: "main-page-navigation-bar__logo",
              "aria-hidden": "true"
            }
          ),
          r && /* @__PURE__ */ m(
            "button",
            {
              className: "main-page-navigation-bar__live-indicator ts-600-s",
              type: "button",
              "aria-label": "Live indicator",
              children: [
                /* @__PURE__ */ a(Me, { className: "main-page-navigation-bar__live-dot" }),
                /* @__PURE__ */ a("span", { className: "main-page-navigation-bar__live-text", children: "В ЭФИРЕ" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ m("nav", { className: "main-page-navigation-bar__nav", children: [
          /* @__PURE__ */ a(
            Ve,
            {
              isActive: e === "main",
              label: "Главная",
              onClick: y
            }
          ),
          /* @__PURE__ */ a(
            Ve,
            {
              isActive: e === "payments",
              label: "Платежи",
              onClick: x
            }
          ),
          /* @__PURE__ */ a(
            Ve,
            {
              isActive: e === "services",
              label: "Сервисы",
              onClick: C
            }
          )
        ] }),
        /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__customer-section", children: [
          /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__customer-info", children: [
            /* @__PURE__ */ a(la, { avatarUrl: h, avatarInitials: v, customer: n }),
            /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__customer-details", children: [
              /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__customer-name-wrapper", children: [
                /* @__PURE__ */ a("span", { className: "main-page-navigation-bar__customer-name ts-500-m", children: n }),
                s && /* @__PURE__ */ a(
                  "button",
                  {
                    className: `main-page-navigation-bar__customer-select hoverOpacity ${S ? "main-page-navigation-bar__customer-select--open" : ""}`,
                    type: "button",
                    onClick: $,
                    "aria-label": "Customer menu",
                    "aria-expanded": S,
                    children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--18", "aria-hidden": "true", children: /* @__PURE__ */ a(Ue, {}) })
                  }
                )
              ] }),
              c && /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__customer-extra", children: [
                o && f && /* @__PURE__ */ a(
                  "img",
                  {
                    src: f,
                    alt: "Tochka Plus",
                    className: "main-page-navigation-bar__tochka-plus"
                  }
                ),
                l && /* @__PURE__ */ a("span", { className: "main-page-navigation-bar__tin ts-500-xs", children: d })
              ] })
            ] })
          ] }),
          /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__actions", children: [
            /* @__PURE__ */ m(
              "button",
              {
                className: "main-page-navigation-bar__action-button hoverOpacity",
                type: "button",
                "aria-label": "Notifications",
                onClick: _,
                children: [
                  /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: /* @__PURE__ */ a(Xe, {}) }),
                  i && /* @__PURE__ */ a(Me, { className: "main-page-navigation-bar__notification-badge" })
                ]
              }
            ),
            /* @__PURE__ */ a(
              "button",
              {
                className: "main-page-navigation-bar__action-button hoverOpacity",
                type: "button",
                "aria-label": "Offers",
                onClick: g,
                children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: /* @__PURE__ */ a(Ua, {}) })
              }
            ),
            /* @__PURE__ */ a(
              "button",
              {
                className: "main-page-navigation-bar__action-button hoverOpacity",
                type: "button",
                "aria-label": "Settings",
                onClick: N,
                children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: /* @__PURE__ */ a(Ye, {}) })
              }
            ),
            /* @__PURE__ */ a(
              "button",
              {
                className: "main-page-navigation-bar__action-button hoverOpacity",
                type: "button",
                "aria-label": "Logout",
                onClick: b,
                children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: /* @__PURE__ */ a(Xa, {}) })
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "main-page-navigation-bar__separator" })
    ] }),
    /* @__PURE__ */ a("div", { className: "main-page-navigation-bar__adaptive", children: /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__content main-page-navigation-bar__content--adaptive", children: [
      /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__customer-info", children: [
        /* @__PURE__ */ a(la, { avatarUrl: h, avatarInitials: v, customer: n }),
        /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__customer-details", children: [
          /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__customer-name-wrapper", children: [
            /* @__PURE__ */ a("span", { className: "main-page-navigation-bar__customer-name ts-500-m", children: n }),
            s && /* @__PURE__ */ a(
              "button",
              {
                className: `main-page-navigation-bar__customer-select hoverOpacity ${S ? "main-page-navigation-bar__customer-select--open" : ""}`,
                type: "button",
                onClick: $,
                "aria-label": "Customer menu",
                "aria-expanded": S,
                children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--18", "aria-hidden": "true", children: /* @__PURE__ */ a(Ue, {}) })
              }
            )
          ] }),
          c && /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__customer-extra", children: [
            o && f && /* @__PURE__ */ a(
              "img",
              {
                src: f,
                alt: "Tochka Plus",
                className: "main-page-navigation-bar__tochka-plus"
              }
            ),
            l && /* @__PURE__ */ a("span", { className: "main-page-navigation-bar__tin ts-500-xs", children: d })
          ] })
        ] })
      ] }),
      /* @__PURE__ */ m("div", { className: "main-page-navigation-bar__actions main-page-navigation-bar__actions--adaptive", children: [
        /* @__PURE__ */ a(
          "button",
          {
            className: "main-page-navigation-bar__action-button hoverOpacity",
            type: "button",
            "aria-label": "Settings",
            onClick: N,
            children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: /* @__PURE__ */ a(Ye, {}) })
          }
        ),
        /* @__PURE__ */ m(
          "button",
          {
            className: "main-page-navigation-bar__action-button hoverOpacity",
            type: "button",
            "aria-label": "Notifications",
            onClick: _,
            children: [
              /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: /* @__PURE__ */ a(Xe, {}) }),
              i && /* @__PURE__ */ a(Me, { className: "main-page-navigation-bar__notification-badge" })
            ]
          }
        )
      ] })
    ] }) })
  ] });
}, br = 74, ca = (e, t, n) => /* @__PURE__ */ a(
  "button",
  {
    className: "navigation-bar__button hoverOpacity",
    type: "button",
    "aria-label": t,
    onClick: n,
    children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: e })
  }
), yn = (e) => e.kind === "step", _e = (e, t, n, r = "") => /* @__PURE__ */ a(
  "button",
  {
    className: `navigation-bar-adaptive__icon-button hoverOpacity ${r}`,
    type: "button",
    "aria-label": t,
    onClick: n,
    children: /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--m", "aria-hidden": "true", children: e })
  }
), xn = (e) => {
  const { titleVariant: t = "title", title: n, description: r, logo: i, progress: s } = e;
  if (t === "none")
    return /* @__PURE__ */ a("div", { className: "navigation-bar-adaptive__title navigation-bar-adaptive__title--empty", "aria-hidden": "true" });
  if (t === "image")
    return /* @__PURE__ */ a("div", { className: "navigation-bar-adaptive__title navigation-bar-adaptive__title--image", children: i });
  if (t === "step-progress" || t === "percent-progress") {
    const o = (s == null ? void 0 : s.value) ?? 0;
    return /* @__PURE__ */ a("div", { className: "navigation-bar-adaptive__title navigation-bar-adaptive__title--progress", children: /* @__PURE__ */ a(
      Nn,
      {
        variant: t === "step-progress" ? "steps" : "percent",
        value: o,
        maxSteps: s == null ? void 0 : s.maxSteps,
        ariaLabel: s == null ? void 0 : s.ariaLabel
      }
    ) });
  }
  return /* @__PURE__ */ m("div", { className: `navigation-bar-adaptive__title ${t === "title-description" ? "navigation-bar-adaptive__title--description" : ""}`, children: [
    n && /* @__PURE__ */ a("div", { className: "navigation-bar-adaptive__title-text ts-500-m", children: n }),
    t === "title-description" && r && /* @__PURE__ */ a("div", { className: "navigation-bar-adaptive__description ts-500-xs", children: r })
  ] });
}, wn = (e) => {
  const {
    rightAccessoryVariant: t = "icon",
    rightIcon: n = /* @__PURE__ */ a(pa, {}),
    secondaryRightIcon: r,
    rightAriaLabel: i = "Action",
    secondaryRightAriaLabel: s = "Secondary action",
    onRightClick: o,
    onSecondaryRightClick: l,
    actionLabel: c = "Text M",
    badgeValue: d = 0
  } = e;
  return t === "none" ? /* @__PURE__ */ a("div", { className: "navigation-bar-adaptive__right navigation-bar-adaptive__right--empty", "aria-hidden": "true" }) : t === "action" ? /* @__PURE__ */ a(
    "button",
    {
      className: "navigation-bar-adaptive__action ts-500-m hoverOpacity",
      type: "button",
      onClick: o,
      children: c
    }
  ) : t === "icon-icon" ? /* @__PURE__ */ m("div", { className: "navigation-bar-adaptive__right", children: [
    _e(n, i, o),
    _e(r ?? n, s, l)
  ] }) : t === "icon-badge" ? /* @__PURE__ */ m("div", { className: "navigation-bar-adaptive__right navigation-bar-adaptive__right--badge", children: [
    /* @__PURE__ */ a(de, { value: d, size: "s" }),
    _e(n, i, o)
  ] }) : /* @__PURE__ */ a("div", { className: "navigation-bar-adaptive__right", children: _e(n, i, o) });
}, Cn = (e) => {
  const {
    title: t,
    description: n,
    rootLinkLabel: r,
    items: i = [],
    className: s = "",
    hasBackButton: o = !0,
    hasActionButton: l = !0,
    hasRootLink: c = !0,
    hasDescription: d = !0,
    backButtonLabel: u = "Go back",
    actionButtonLabel: f = "Clear",
    backButtonIcon: h = /* @__PURE__ */ a(we, {}),
    actionButtonIcon: v = /* @__PURE__ */ a(pa, {}),
    onBackClick: p,
    onActionClick: _,
    onRootLinkClick: g,
    isInverted: N,
    isSticky: b
  } = e, y = i.length > 0, x = !!n && d, C = !!r && c, S = y && i.every(yn), I = [
    "navigation-bar",
    b ? "navigation-bar--sticky" : "",
    s
  ].filter(Boolean).join(" "), w = [
    "navigation-bar-adaptive",
    N ? "navigation-bar-adaptive--inverted" : "",
    b ? "navigation-bar-adaptive--sticky" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(Q, { children: [
    /* @__PURE__ */ m("section", { className: I, children: [
      (o || l) && /* @__PURE__ */ m("div", { className: "navigation-bar__buttons", children: [
        o && ca(h, u, p),
        l && ca(v, f, _)
      ] }),
      /* @__PURE__ */ m("div", { className: "navigation-bar__header", children: [
        C && /* @__PURE__ */ m(
          "button",
          {
            className: "navigation-bar__root-link hoverOpacity",
            type: "button",
            onClick: g,
            children: [
              /* @__PURE__ */ a("span", { className: "navigation-bar__root-link-label ts-500-s", children: r }),
              /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--xs navigation-bar__root-link-icon", "aria-hidden": "true", children: /* @__PURE__ */ a(ua, {}) })
            ]
          }
        ),
        /* @__PURE__ */ m("div", { className: "navigation-bar__title-block", children: [
          /* @__PURE__ */ a("h2", { className: "navigation-bar__title ts-600-2xl", children: t }),
          x && /* @__PURE__ */ a("p", { className: "navigation-bar__description ts-500-xs", children: n })
        ] })
      ] }),
      y && /* @__PURE__ */ a("div", { className: "navigation-bar__items", role: S ? "list" : void 0, children: i.map(($, V) => {
        const P = $.key ?? V;
        if ($.kind === "step") {
          const Z = $.state === "current", T = $.state === "completed", z = T && !!$.onClick, q = [
            "navigation-bar__step",
            Z ? "navigation-bar__step--current" : "",
            T ? "navigation-bar__step--completed" : "",
            z ? "hoverOpacity" : ""
          ].filter(Boolean).join(" "), j = /* @__PURE__ */ m(Q, { children: [
            /* @__PURE__ */ a("span", { className: "navigation-bar__step-indicator", "aria-hidden": "true" }),
            /* @__PURE__ */ a("span", { className: "navigation-bar__step-label ts-500-m", children: $.label })
          ] });
          return z ? /* @__PURE__ */ a(
            "button",
            {
              className: q,
              type: "button",
              role: "listitem",
              onClick: $.onClick,
              children: j
            },
            P
          ) : /* @__PURE__ */ a(
            "div",
            {
              className: q,
              role: "listitem",
              children: j
            },
            P
          );
        }
        return $.href ? /* @__PURE__ */ a(
          "a",
          {
            className: "navigation-bar__link hoverOpacity",
            href: $.isDisabled ? void 0 : $.href,
            onClick: $.onClick,
            "aria-disabled": $.isDisabled || void 0,
            children: /* @__PURE__ */ a("span", { className: "navigation-bar__link-label ts-500-s", children: $.label })
          },
          P
        ) : /* @__PURE__ */ a(
          "button",
          {
            className: "navigation-bar__link hoverOpacity",
            type: "button",
            onClick: $.onClick,
            disabled: $.isDisabled,
            children: /* @__PURE__ */ a("span", { className: "navigation-bar__link-label ts-500-s", children: $.label })
          },
          P
        );
      }) })
    ] }),
    /* @__PURE__ */ m("section", { className: w, children: [
      /* @__PURE__ */ a("div", { className: "navigation-bar-adaptive__left", children: _e(
        e.leftIcon ?? /* @__PURE__ */ a(we, {}),
        e.leftAriaLabel ?? "Go back",
        e.onLeftClick ?? e.onBackClick
      ) }),
      xn(e),
      wn(e)
    ] })
  ] });
}, yr = ({
  title: e,
  description: t,
  leftAccessory: n,
  variant: r = "default",
  hasDescription: i = !0,
  className: s = "",
  onClick: o,
  isDisabled: l = !1
}) => {
  const c = [
    "page-action",
    `page-action--${r}`,
    !t || !i ? "page-action--single-line" : "",
    l ? "is-disabled" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "button",
    {
      className: c,
      type: "button",
      onClick: o,
      disabled: l,
      children: [
        n && /* @__PURE__ */ a("div", { className: "page-action__left", "aria-hidden": "true", children: n }),
        /* @__PURE__ */ m("div", { className: "page-action__text", children: [
          /* @__PURE__ */ a("p", { className: `page-action__title ${r === "danger" ? "ts-500-l" : "ts-400-l"}`, children: e }),
          t && i && /* @__PURE__ */ a("p", { className: "page-action__description ts-400-s", children: t })
        ] })
      ]
    }
  );
}, xr = ({
  size: e,
  navigationBar: t,
  rightPanel: n,
  children: r,
  topOffset: i = 0,
  className: s = ""
}) => {
  const o = e === "s" && !!n, l = [
    "page-layout",
    `page-layout--${e}`,
    o ? "page-layout--has-right-panel" : "",
    s
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m(
    "div",
    {
      className: l,
      style: i ? { "--page-layout-top-offset": `${i}px` } : void 0,
      children: [
        /* @__PURE__ */ a("div", { className: "page-layout__nav", children: t }),
        /* @__PURE__ */ a("div", { className: "page-layout__content-wrapper", children: /* @__PURE__ */ a("div", { className: "page-layout__content", children: r }) }),
        o && /* @__PURE__ */ a("div", { className: "page-layout__right-panel", children: n })
      ]
    }
  );
}, Re = ({
  children: e = "Text 5XL",
  className: t = ""
}) => {
  const r = [
    "promo-page-title",
    Ne(ze) ? "ts-600-3xl" : "ts-600-5xl",
    t
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ a("h2", { className: r, children: e });
}, kn = ({
  items: e,
  hasIcons: t = !1,
  hasDescriptions: n = !1
}) => {
  if (e.length < 2 || e.length > 4)
    throw new Error("PromoPageBanner AIB requires between 2 and 4 items.");
  const r = [
    "promo-page-banner-aib",
    `promo-page-banner-aib--${e.length}-items`,
    t && "promo-page-banner-aib--with-icons",
    n && "promo-page-banner-aib--with-descriptions"
  ].filter(Boolean).join(" "), i = e.length === 4 ? "ts-500-m" : "ts-500-l";
  return /* @__PURE__ */ a("section", { className: r, "aria-label": "Преимущества", children: e.map((s, o) => /* @__PURE__ */ m("article", { className: "promo-page-banner-aib__item", children: [
    t && s.icon && /* @__PURE__ */ a("div", { className: "promo-page-banner-aib__icon", "aria-hidden": "true", children: s.icon }),
    /* @__PURE__ */ m("div", { className: "promo-page-banner-aib__text", children: [
      /* @__PURE__ */ a("h3", { className: "promo-page-banner-aib__title ts-600-xl", children: s.title }),
      n && s.description && /* @__PURE__ */ a("p", { className: `promo-page-banner-aib__description ${i}`, children: s.description })
    ] })
  ] }, o)) });
}, Sn = () => /* @__PURE__ */ a("span", { className: "promo-page-banner__default-image", "aria-hidden": "true" }), wr = ({
  title: e = "Text 5XL",
  description: t = "Text XL",
  buttonLabel: n = "Text M",
  image: r,
  imageSrc: i,
  imageAlt: s = "",
  hasImage: o = !0,
  hasDescription: l = !0,
  hasButton: c = !0,
  hasNavigation: d = !0,
  imageOverflow: u = "hidden",
  imageObjectFit: f = "contain",
  imageObjectPosition: h,
  onButtonClick: v,
  hasAib: p = !1,
  aibItems: _ = [],
  hasAibIcons: g = !1,
  hasAibDescriptions: N = !1,
  className: b = ""
}) => {
  const x = Ne(ze) ? "ts-500-m" : "ts-500-xl", C = [
    "promo-page-banner",
    !o && "promo-page-banner--without-image",
    u === "visible" && "promo-page-banner--image-overflow-visible",
    b
  ].filter(Boolean).join(" "), I = /* @__PURE__ */ m("section", { className: C, children: [
    d && /* @__PURE__ */ a(
      Cn,
      {
        isInverted: !0,
        className: "promo-page-banner__navigation",
        titleVariant: "none",
        rightAccessoryVariant: "none"
      }
    ),
    /* @__PURE__ */ m("div", { className: "promo-page-banner__content", children: [
      o && /* @__PURE__ */ a("div", { className: "promo-page-banner__image", children: i ? /* @__PURE__ */ a(
        "img",
        {
          className: "promo-page-banner__image-img",
          src: i,
          alt: s,
          style: { objectFit: f, objectPosition: h }
        }
      ) : r || /* @__PURE__ */ a(Sn, {}) }),
      /* @__PURE__ */ m("div", { className: "promo-page-banner__info", children: [
        /* @__PURE__ */ m("div", { className: "promo-page-banner__text", children: [
          /* @__PURE__ */ a(Re, { className: "promo-page-banner__title", children: e }),
          l && t && /* @__PURE__ */ a("p", { className: `promo-page-banner__description ${x}`, children: t })
        ] }),
        c && /* @__PURE__ */ a("div", { className: "promo-page-banner__button-block", children: /* @__PURE__ */ a(
          ne,
          {
            className: "promo-page-banner__button",
            variant: "white",
            onClick: v,
            children: n
          }
        ) })
      ] })
    ] })
  ] });
  return p ? /* @__PURE__ */ m("div", { className: "promo-page-banner-group", children: [
    I,
    /* @__PURE__ */ a(
      kn,
      {
        items: _,
        hasIcons: g,
        hasDescriptions: N
      }
    )
  ] }) : I;
}, Bn = () => /* @__PURE__ */ a(
  oe,
  {
    size: "m",
    shape: "circle",
    icon: /* @__PURE__ */ a(le, {}),
    style: {
      "--avatar-size": "44px",
      "--avatar-content-size": "20px",
      "--avatar-surface": "var(--bg-brand)",
      "--avatar-color": "var(--primitive-default)"
    }
  }
), $n = () => /* @__PURE__ */ a("span", { className: "promo-page-card__default-image", "aria-hidden": "true" }), Cr = ({
  title: e = "Text XL",
  description: t = "Text M",
  avatar: n,
  image: r,
  imageSrc: i,
  imageAlt: s = "",
  hasAvatar: o = !0,
  hasImage: l = !0,
  hasDescription: c = !0,
  isHorizontal: d = !1,
  className: u = ""
}) => {
  const f = [
    "promo-page-card",
    d && "promo-page-card--horizontal",
    !l && "promo-page-card--without-image",
    u
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("article", { className: f, children: [
    /* @__PURE__ */ m("div", { className: "promo-page-card__content", children: [
      o && /* @__PURE__ */ a("div", { className: "promo-page-card__avatar", children: n || /* @__PURE__ */ a(Bn, {}) }),
      /* @__PURE__ */ m("div", { className: "promo-page-card__text", children: [
        /* @__PURE__ */ a("h3", { className: "promo-page-card__title ts-600-xl", children: e }),
        c && t && /* @__PURE__ */ a("p", { className: "promo-page-card__description ts-500-m", children: t })
      ] })
    ] }),
    l && !d && /* @__PURE__ */ a("div", { className: "promo-page-card__image", children: i ? /* @__PURE__ */ a("img", { className: "promo-page-card__image-img", src: i, alt: s }) : r || /* @__PURE__ */ a($n, {}) })
  ] });
}, Tn = () => /* @__PURE__ */ a("span", { className: "promo-page-horizontal-card__default-image", "aria-hidden": "true" }), kr = ({
  title: e = "Text 2XL",
  description: t = "Text L",
  buttonLabel: n = "Text M",
  image: r,
  imageSrc: i,
  imageAlt: s = "",
  variant: o = "default",
  hasDescription: l = !0,
  hasButton: c = !0,
  imageOverflow: d = "hidden",
  imageObjectFit: u = "cover",
  imageObjectPosition: f,
  onButtonClick: h,
  className: v = ""
}) => {
  const p = o === "accent", _ = [
    "promo-page-horizontal-card",
    p && "promo-page-horizontal-card--accent",
    d === "visible" && "promo-page-horizontal-card--image-overflow-visible",
    v
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("article", { className: _, children: [
    /* @__PURE__ */ m("div", { className: "promo-page-horizontal-card__content", children: [
      /* @__PURE__ */ m("div", { className: "promo-page-horizontal-card__text", children: [
        /* @__PURE__ */ a("h3", { className: "promo-page-horizontal-card__title ts-600-2xl", children: e }),
        l && t && /* @__PURE__ */ a("p", { className: "promo-page-horizontal-card__description ts-500-l", children: t })
      ] }),
      p && c && /* @__PURE__ */ a(
        ne,
        {
          className: "promo-page-horizontal-card__button",
          variant: "primary",
          onClick: h,
          children: n
        }
      )
    ] }),
    /* @__PURE__ */ a("div", { className: "promo-page-horizontal-card__image", children: i ? /* @__PURE__ */ a(
      "img",
      {
        className: "promo-page-horizontal-card__image-img",
        src: i,
        alt: s,
        style: { objectFit: u, objectPosition: f }
      }
    ) : r || /* @__PURE__ */ a(Tn, {}) })
  ] });
}, Sr = ({
  title: e = "Text 5XL",
  description: t = "Text L",
  variant: n = "form",
  children: r,
  content: i,
  action: s,
  isSuccess: o = !1,
  successTitle: l = "Получили вашу заявку",
  successDescription: c = "Перезвоним в течение рабочего дня, чтобы уточнить все детали",
  successAction: d,
  successImage: u,
  successImageSrc: f,
  successImageAlt: h = "",
  successContent: v,
  className: p = ""
}) => {
  const _ = [
    "promo-page-cta",
    `promo-page-cta--${n}`,
    o && "promo-page-cta--success",
    p
  ].filter(Boolean).join(" ");
  if (o) {
    const N = f ? /* @__PURE__ */ a("img", { className: "promo-page-cta__success-image-img", src: f, alt: h }) : u;
    return /* @__PURE__ */ m("section", { className: _, children: [
      /* @__PURE__ */ m("div", { className: "promo-page-cta__success-content", children: [
        /* @__PURE__ */ m("div", { className: "promo-page-cta__success-text", children: [
          /* @__PURE__ */ a(Re, { className: "promo-page-cta__title", children: l }),
          c && /* @__PURE__ */ a("p", { className: "promo-page-cta__description ts-500-l", children: c }),
          v && /* @__PURE__ */ a("div", { className: "promo-page-cta__success-extra", children: v })
        ] }),
        d && /* @__PURE__ */ a(
          ne,
          {
            className: "promo-page-cta__success-button",
            size: "m",
            isHugWidth: !0,
            onClick: d.onClick,
            isDisabled: d.isDisabled,
            isLoading: d.isLoading,
            children: d.label
          }
        )
      ] }),
      N && /* @__PURE__ */ a("div", { className: "promo-page-cta__success-image", children: N })
    ] });
  }
  const g = n === "content" ? /* @__PURE__ */ m("div", { className: "promo-page-cta__content-action", children: [
    i && /* @__PURE__ */ a("div", { className: "promo-page-cta__content-text ts-400-l", children: i }),
    s && /* @__PURE__ */ a(
      ne,
      {
        className: "promo-page-cta__button",
        variant: "primary",
        onClick: s.onClick,
        isDisabled: s.isDisabled,
        isLoading: s.isLoading,
        children: s.label
      }
    )
  ] }) : r;
  return /* @__PURE__ */ m("section", { className: _, children: [
    /* @__PURE__ */ m("div", { className: "promo-page-cta__text", children: [
      /* @__PURE__ */ a(Re, { className: "promo-page-cta__title", children: e }),
      t && /* @__PURE__ */ a("p", { className: "promo-page-cta__description ts-500-l", children: t })
    ] }),
    /* @__PURE__ */ a("div", { className: "promo-page-cta__right", children: g })
  ] });
}, In = () => /* @__PURE__ */ a("span", { className: "promo-page-steps__default-image", "aria-hidden": "true" }), Br = ({
  title: e = "Text 5XL",
  hasTitle: t = !0,
  steps: n,
  className: r = ""
}) => {
  const i = Ne(ze), s = ["promo-page-steps", r].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("section", { className: s, children: [
    t && /* @__PURE__ */ a("h2", { className: `promo-page-steps__title ${i ? "ts-600-3xl" : "ts-600-5xl"}`, children: e }),
    /* @__PURE__ */ a("div", { className: "promo-page-steps__list", children: n.map((o, l) => {
      const c = o.imageSrc ? /* @__PURE__ */ a("img", { className: "promo-page-steps__image-img", src: o.imageSrc, alt: o.imageAlt || "" }) : o.image || /* @__PURE__ */ a(In, {}), d = o.tag === !1 ? null : o.tag ?? /* @__PURE__ */ m(
        Na,
        {
          variant: "filled",
          shape: "square",
          size: "l",
          className: "promo-page-steps__tag",
          children: [
            "Шаг ",
            l + 1
          ]
        }
      );
      return /* @__PURE__ */ m("article", { className: "promo-page-steps__step", children: [
        /* @__PURE__ */ m("div", { className: "promo-page-steps__text", children: [
          /* @__PURE__ */ m("div", { className: "promo-page-steps__text-content", children: [
            d,
            /* @__PURE__ */ a("h3", { className: `promo-page-steps__step-title ${i ? "ts-600-2xl" : "ts-600-4xl"}`, children: o.title }),
            o.description && /* @__PURE__ */ a("p", { className: "promo-page-steps__description ts-400-l", children: o.description })
          ] }),
          o.leftContent && /* @__PURE__ */ a("div", { className: "promo-page-steps__content", children: o.leftContent })
        ] }),
        /* @__PURE__ */ a("div", { className: "promo-page-steps__image", children: c })
      ] }, l);
    }) })
  ] });
};
function jn(e) {
  const { mode: t, width: n, minWidth: r, maxWidth: i } = e;
  if (t === "fixed") {
    const s = n ?? 0, o = r !== void 0 ? Math.max(s, r) : s, l = i !== void 0 ? Math.min(s, i) : s, c = Math.max(o, l);
    return c === 0 ? "auto" : `${c}px`;
  }
  return t === "content" ? r !== void 0 && i !== void 0 ? `minmax(${r}px, ${i}px)` : r !== void 0 ? `minmax(${r}px, auto)` : i !== void 0 ? `minmax(0, ${i}px)` : "auto" : r !== void 0 && i !== void 0 ? `minmax(${r}px, ${i}px)` : r !== void 0 ? `minmax(${r}px, 1fr)` : i !== void 0 ? `minmax(0, ${i}px)` : "1fr";
}
function Dn(e) {
  return typeof e == "number" ? `repeat(${e}, 1fr)` : e.map(jn).join(" ");
}
const $r = ({
  children: e,
  columns: t = 1,
  gridTemplateColumns: n,
  className: r = ""
}) => {
  const i = {
    gridTemplateColumns: n ?? Dn(t)
  };
  return /* @__PURE__ */ a(
    "div",
    {
      className: ["table", r].filter(Boolean).join(" "),
      style: i,
      children: e
    }
  );
}, da = {
  number: { decimalScale: 0 },
  currency: { suffix: " ₽", decimalScale: 2 },
  percent: { suffix: " %", decimalScale: 2 }
}, Tr = ({
  hasTitle: e = !0,
  title: t,
  hasDescription: n = !1,
  description: r,
  hasTag: i = !1,
  tag: s,
  hasLeftAccessory: o = !1,
  leftAccessory: l,
  hasRightAccessory: c = !1,
  rightAccessory: d,
  titleStyle: u = "400",
  isEdit: f = !1,
  placeholder: h,
  onTitleChange: v,
  editFormat: p,
  editSuffix: _,
  editDecimalScale: g,
  onEditValueChange: N,
  isDisabled: b = !1,
  isError: y = !1,
  backgroundColor: x,
  style: C,
  className: S = "",
  onClick: I
}) => {
  const w = O(null), $ = f && e, P = [
    "table-cell",
    b ? "table-cell--disabled" : "",
    y ? "table-cell--error" : "",
    !!I || $ ? "table-cell--interactive" : "",
    $ ? "table-cell--edit" : "",
    S
  ].filter(Boolean).join(" "), q = e && (f || t !== void 0) || n && r !== void 0 || i && s !== void 0, j = y, D = !y && c && d, A = (K) => {
    var G;
    b || ($ && K.target !== w.current && ((G = w.current) == null || G.focus()), I == null || I());
  };
  return /* @__PURE__ */ m(
    "div",
    {
      className: P,
      style: x ? { "--table-cell-bg": x, ...C } : C,
      onClick: A,
      role: I && !$ ? "button" : void 0,
      tabIndex: I && !$ && !b ? 0 : void 0,
      children: [
        o && l && /* @__PURE__ */ a("div", { className: "table-cell__left", children: l }),
        q && /* @__PURE__ */ m("div", { className: "table-cell__content", children: [
          e && ($ ? p ? /* @__PURE__ */ a(
            Ia,
            {
              inputRef: w,
              className: `table-cell__title-input ts-${u}-m`,
              value: t !== void 0 ? Number(t) : null,
              onValueChange: N,
              suffix: _ ?? da[p].suffix,
              decimalScale: g ?? da[p].decimalScale,
              placeholder: h,
              disabled: b
            }
          ) : /* @__PURE__ */ a(
            "input",
            {
              ref: w,
              className: `table-cell__title-input ts-${u}-m`,
              value: t ?? "",
              placeholder: h,
              disabled: b,
              onChange: (K) => v == null ? void 0 : v(K.target.value)
            }
          ) : t !== void 0 && /* @__PURE__ */ a("p", { className: `table-cell__title ts-${u}-m`, children: t })),
          n && r !== void 0 && /* @__PURE__ */ a("p", { className: "table-cell__description ts-400-s", children: r }),
          i && s !== void 0 && /* @__PURE__ */ a("div", { className: "table-cell__tag", children: s })
        ] }),
        (D || j) && /* @__PURE__ */ a("div", { className: "table-cell__right", children: j ? /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--s", children: /* @__PURE__ */ a(et, {}) }) : d })
      ]
    }
  );
}, Ir = ({
  tabs: e,
  size: t = "xl",
  hasAction: n = !1,
  actionLabel: r,
  actionIcon: i,
  onActionClick: s,
  defaultSelectedIndex: o = 0,
  selectedIndex: l,
  onTabChange: c,
  className: d = ""
}) => {
  var _;
  const u = l !== void 0, [f, h] = R(o), v = u ? l : f, p = (g) => {
    g !== v && (u || h(g), c == null || c(g));
  };
  return /* @__PURE__ */ m("div", { className: `tabs-carousel ${d}`.trim(), children: [
    /* @__PURE__ */ m("div", { className: "tabs-carousel__bar", children: [
      /* @__PURE__ */ a("div", { className: "tabs-carousel__tabs", children: e.map((g, N) => {
        const b = N === v;
        return /* @__PURE__ */ m(
          "button",
          {
            type: "button",
            className: [
              "tabs-carousel__tab",
              `tabs-carousel__tab--${t}`,
              b ? "is-active" : ""
            ].filter(Boolean).join(" "),
            onClick: () => p(N),
            "aria-selected": b,
            children: [
              /* @__PURE__ */ a("span", { className: `tabs-carousel__tab-label ts-600-${t}`, children: g.label }),
              g.badge !== void 0 && /* @__PURE__ */ a("span", { className: `tabs-carousel__tab-badge tabs-carousel__tab-badge--${t}`, children: /* @__PURE__ */ a(
                de,
                {
                  value: g.badge,
                  size: "s",
                  color: "var(--primitive-brand)",
                  textColor: "var(--primitive-default)"
                }
              ) })
            ]
          },
          N
        );
      }) }),
      n && /* @__PURE__ */ m(
        "button",
        {
          type: "button",
          className: "tabs-carousel__action",
          onClick: s,
          children: [
            r && /* @__PURE__ */ a("span", { className: "tabs-carousel__action-label ts-500-m", children: r }),
            i && /* @__PURE__ */ a("span", { className: "tabs-carousel__action-icon ds-icon ds-icon--m", "aria-hidden": "true", children: i })
          ]
        }
      )
    ] }),
    ((_ = e[v]) == null ? void 0 : _.content) !== void 0 && /* @__PURE__ */ a("div", { className: "tabs-carousel__content", children: /* @__PURE__ */ a(ba, { children: e[v].content }) })
  ] });
}, jr = ({
  label: e,
  description: t,
  errorMessage: n,
  placeholder: r,
  value: i = "",
  onChange: s,
  isDisabled: o = !1,
  isError: l = !1,
  maxLength: c,
  hasHelpIcon: d = !1,
  helpText: u
}) => {
  const f = O(null), h = l ? n : t, v = () => {
    const _ = f.current;
    _ && (_.style.height = "auto", _.style.height = `${_.scrollHeight}px`);
  };
  M(() => {
    v();
  }, [i]);
  const p = [
    "text-area",
    o ? "text-area--disabled" : "",
    l ? "text-area--error" : ""
  ].filter(Boolean).join(" ");
  return /* @__PURE__ */ m("label", { className: p, children: [
    /* @__PURE__ */ a("div", { className: "text-area__content", children: /* @__PURE__ */ m("div", { className: "text-area__main", children: [
      /* @__PURE__ */ m("div", { className: "text-area__header", children: [
        /* @__PURE__ */ m("div", { className: "text-area__header-main", children: [
          e && /* @__PURE__ */ a("p", { className: "text-area__title ts-500-s", children: e }),
          e && d && (u ? /* @__PURE__ */ a(Ke, { trigger: /* @__PURE__ */ a("span", { className: "text-area__help ds-icon", "aria-hidden": "true", children: /* @__PURE__ */ a(fe, {}) }), children: u }) : /* @__PURE__ */ a("span", { className: "text-area__help ds-icon hoverOpacity", "aria-hidden": "true", children: /* @__PURE__ */ a(fe, {}) }))
        ] }),
        c && /* @__PURE__ */ m("p", { className: "text-area__counter ts-400-xs", children: [
          i.length,
          "/",
          c
        ] })
      ] }),
      /* @__PURE__ */ a(
        "textarea",
        {
          ref: f,
          className: "text-area__field ts-400-m",
          placeholder: r,
          value: i,
          onChange: (_) => s == null ? void 0 : s(_.target.value),
          disabled: o,
          maxLength: c
        }
      )
    ] }) }),
    h && /* @__PURE__ */ m("div", { className: "text-area__meta", children: [
      /* @__PURE__ */ a("div", { className: "text-area__divider" }),
      /* @__PURE__ */ a("p", { className: "text-area__description ts-400-s", children: h })
    ] })
  ] });
}, xe = (e, t = "ds-icon--m") => /* @__PURE__ */ a("span", { className: `ds-icon ${t} widget-title-accessory__icon`, "aria-hidden": "true", children: e }), En = ({
  variant: e = "icon",
  className: t = "",
  content: n,
  text: r = e === "description" ? "Text S" : "Text M",
  icon: i = /* @__PURE__ */ a(le, {}),
  secondaryIcon: s = /* @__PURE__ */ a(Ya, {}),
  onClick: o
}) => {
  const l = ["widget-title-accessory", `widget-title-accessory--${e}`, t].filter(Boolean).join(" ");
  if (n)
    return /* @__PURE__ */ a("div", { className: l, children: n });
  if (e === "custom")
    return null;
  const c = e === "icon" || e === "link" || e === "link-icon" || e === "icon-icon" || e === "editing-mode", d = c ? "button" : "div";
  return /* @__PURE__ */ m(
    d,
    {
      className: `${l} ${c ? "hoverOpacity" : ""}`.trim(),
      type: d === "button" ? "button" : void 0,
      onClick: c ? o : void 0,
      children: [
        (e === "link" || e === "link-icon" || e === "description") && /* @__PURE__ */ a(
          "span",
          {
            className: e === "description" ? "widget-title-accessory__description ts-400-s" : "widget-title-accessory__link ts-500-m",
            children: r
          }
        ),
        (e === "icon" || e === "link-icon" || e === "icon-icon") && xe(i),
        e === "icon-icon" && xe(s),
        e === "editing-mode" && /* @__PURE__ */ m(Q, { children: [
          xe(/* @__PURE__ */ a(Wa, {}), "ds-icon--18"),
          xe(s)
        ] }),
        e === "none" && /* @__PURE__ */ a(de, { value: 0, color: "transparent", textColor: "transparent", className: "widget-title-accessory__none" })
      ]
    }
  );
}, Vn = ({
  title: e,
  description: t,
  className: n = "",
  hasDescription: r = !0,
  hasChevron: i = !0,
  hasRightAccessory: s = !0,
  chevron: o = /* @__PURE__ */ a(ua, {}),
  rightAccessory: l,
  rightAccessoryVariant: c = "icon",
  rightAccessoryText: d,
  rightAccessoryIcon: u,
  rightAccessorySecondaryIcon: f,
  onRightAccessoryClick: h
}) => {
  const v = !!t && r, p = i && o != null;
  return /* @__PURE__ */ m("div", { className: `widget-title ${n}`, children: [
    /* @__PURE__ */ m("div", { className: "widget-title__header", children: [
      /* @__PURE__ */ m("div", { className: `widget-title__main${p ? " hoverOpacity" : ""}`, children: [
        /* @__PURE__ */ a("h3", { className: "widget-title__title ts-600-xl", children: e }),
        p && /* @__PURE__ */ a("span", { className: "ds-icon ds-icon--18 widget-title__chevron", "aria-hidden": "true", children: o })
      ] }),
      s && (l ?? /* @__PURE__ */ a(
        En,
        {
          variant: c,
          text: d,
          icon: u,
          secondaryIcon: f,
          onClick: h
        }
      ))
    ] }),
    v && /* @__PURE__ */ a("p", { className: "widget-title__description ts-400-s", children: t })
  ] });
}, Dr = ({
  variant: e = "outlined",
  isOutlinedOnAdaptive: t = !1,
  children: n,
  className: r = "",
  contentClassName: i = "",
  minContentHeight: s = 146,
  ...o
}) => {
  const l = typeof s == "number" ? { minHeight: `${s}px` } : { minHeight: s };
  return /* @__PURE__ */ m("section", { className: `widget widget--${e}${e === "outlined" && t ? " widget--outlined-adaptive" : ""} ${r}`, children: [
    /* @__PURE__ */ a(Vn, { ...o }),
    /* @__PURE__ */ a("div", { className: `widget__content ${i}`, style: l, children: n })
  ] });
}, Mn = (e) => typeof e == "string" ? document.querySelector(e) : e && "current" in e ? e.current : e, Ln = (e, t = {}) => {
  var n;
  typeof document > "u" || (n = Mn(e)) == null || n.scrollIntoView({
    behavior: "smooth",
    block: "center",
    ...t
  });
}, Er = (e, t = {}) => he(
  () => Ln(e, t),
  [e, t]
);
export {
  er as AccordeonCell,
  Jn as ActionFormCell,
  qn as ActionSheet,
  Un as ActionSheetButton,
  Xn as ActionSheetFooter,
  Yn as ActionSheetHeader,
  Qn as Alert,
  oe as Avatar,
  gt as AvatarCheckbox,
  tr as BREAKPOINT_DESKTOP_S,
  _a as BREAKPOINT_MOBILE,
  ze as BREAKPOINT_TABLET,
  de as Badge,
  Fe as BottomSheet,
  He as BottomSheetHeader,
  st as BottomSheetSearch,
  ne as Button,
  bt as Cell,
  ar as CellLeftAccessory,
  ft as CellRightAccessory,
  dt as Checkbox,
  nr as Chip,
  rr as ContextMenu,
  ir as ContextualNotification,
  cr as Divider,
  dr as DividerAccessory,
  sr as Drawer,
  or as DrawerFooter,
  lr as DrawerHeader,
  kt as DrawerHeaderTitle,
  ur as Dropdown,
  hr as FadingList,
  mr as FeedbackBanner,
  pr as FlowResultView,
  fr as Footer,
  Vt as FooterIconButton,
  vr as FormCell,
  _r as HeaderButton,
  jt as IconButton,
  gr as Input,
  Nn as LinearProgress,
  At as LinkCell,
  Nr as MainPageNavigationBar,
  Rt as Modal,
  Pt as ModalFooter,
  Ot as ModalHeader,
  Cn as NavigationBar,
  yr as PageAction,
  xr as PageLayout,
  wr as PromoPageBanner,
  Cr as PromoPageCard,
  Sr as PromoPageCta,
  kr as PromoPageHorizontalCard,
  Br as PromoPageSteps,
  Re as PromoPageTitle,
  ut as Radio,
  Ve as SCINavigationButton,
  it as Search,
  J as Spinner,
  ht as Stepper,
  mt as Switch,
  ba as SwitchTransitionContent,
  $r as Table,
  Tr as TableCell,
  Ir as TabsCarousel,
  Na as Tag,
  jr as TextArea,
  Ke as Tooltip,
  Dr as Widget,
  Vn as WidgetTitle,
  En as WidgetTitleAccessory,
  br as mainNavHeight,
  Ln as scrollToElement,
  Ne as useIsMobile,
  Er as useScrollTo
};
