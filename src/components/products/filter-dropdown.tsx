"use client";

import { Check, ChevronDown } from "lucide-react";
import {
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";

type FilterDropdownProps = {
  label: string;
  value: string;
  placeholder: string;
  options: string[];
  onChange: (value: string) => void;
};

export function FilterDropdown({
  label,
  value,
  placeholder,
  options,
  onChange,
}: FilterDropdownProps) {
  const labelId = useId();
  const valueId = useId();
  const listboxId = useId();
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const dropdownOptions = useMemo(
    () => [
      { label: placeholder, value: "" },
      ...options.map((option) => ({ label: option, value: option })),
    ],
    [options, placeholder],
  );
  const selectedIndex = dropdownOptions.findIndex(
    (option) => option.value === value,
  );
  const visibleIndex = selectedIndex === -1 ? 0 : selectedIndex;

  useEffect(() => {
    if (!open) {
      return;
    }

    const activeOption = optionRefs.current[activeIndex];
    activeOption?.focus();
    activeOption?.scrollIntoView({ block: "nearest" });
  }, [activeIndex, open]);

  useEffect(() => {
    if (!open) {
      return;
    }

    function closeOnOutsidePointer(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("pointerdown", closeOnOutsidePointer);
    return () =>
      document.removeEventListener("pointerdown", closeOnOutsidePointer);
  }, [open]);

  function chooseOption(index: number) {
    onChange(dropdownOptions[index].value);
    setOpen(false);
    triggerRef.current?.focus();
  }

  function moveActiveOption(index: number) {
    setActiveIndex(
      (index + dropdownOptions.length) % dropdownOptions.length,
    );
  }

  function handleTriggerKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") {
      return;
    }

    event.preventDefault();
    setActiveIndex(visibleIndex);
    setOpen(true);
  }

  function handleOptionKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    switch (event.key) {
      case "ArrowDown":
        event.preventDefault();
        moveActiveOption(index + 1);
        break;
      case "ArrowUp":
        event.preventDefault();
        moveActiveOption(index - 1);
        break;
      case "Home":
        event.preventDefault();
        setActiveIndex(0);
        break;
      case "End":
        event.preventDefault();
        setActiveIndex(dropdownOptions.length - 1);
        break;
      case "Enter":
      case " ":
        event.preventDefault();
        chooseOption(index);
        break;
      case "Escape":
        event.preventDefault();
        setOpen(false);
        triggerRef.current?.focus();
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        if (/^[a-z0-9]$/i.test(event.key)) {
          const searchKey = event.key.toLowerCase();
          const nextIndex = Array.from(
            { length: dropdownOptions.length },
            (_, offset) => (index + offset + 1) % dropdownOptions.length,
          ).find((candidate) =>
            dropdownOptions[candidate].label
              .toLowerCase()
              .startsWith(searchKey),
          );

          if (nextIndex !== undefined) {
            event.preventDefault();
            setActiveIndex(nextIndex);
          }
        }
    }
  }

  return (
    <div ref={rootRef} className="relative">
      <span
        id={labelId}
        className="block text-xs font-semibold text-navy-950"
      >
        {label}
      </span>
      <button
        ref={triggerRef}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-labelledby={`${labelId} ${valueId}`}
        onClick={() => {
          if (open) {
            setOpen(false);
          } else {
            setActiveIndex(visibleIndex);
            setOpen(true);
          }
        }}
        onKeyDown={handleTriggerKeyDown}
        className="mt-2 flex min-h-11 w-full items-center justify-between gap-3 rounded-sm border border-steel-200 bg-white px-3 text-left text-sm text-navy-950 outline-none transition-colors hover:border-steel-300 focus-visible:border-orange-500 aria-expanded:border-orange-500"
      >
        <span id={valueId} className="min-w-0 flex-1 truncate">
          {dropdownOptions[visibleIndex].label}
        </span>
        <ChevronDown
          size={16}
          className={`shrink-0 text-steel-500 transition-transform ${
            open ? "rotate-180" : ""
          }`}
          aria-hidden="true"
        />
      </button>
      {open && (
        <div
          id={listboxId}
          role="listbox"
          aria-labelledby={labelId}
          className="absolute left-0 right-0 top-full z-50 mt-1 max-h-60 overflow-y-auto rounded-sm border border-steel-200 bg-white py-1 shadow-lg"
        >
          {dropdownOptions.map((option, index) => {
            const selected = option.value === value;

            return (
              <button
                key={option.value || "all"}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
                id={`${listboxId}-option-${index}`}
                type="button"
                role="option"
                aria-selected={selected}
                tabIndex={-1}
                onClick={() => chooseOption(index)}
                onKeyDown={(event) => handleOptionKeyDown(event, index)}
                className={`flex min-h-9 w-full items-center justify-between gap-3 px-3 py-2 text-left text-sm leading-5 outline-none transition-colors focus-visible:bg-paper ${
                  selected
                    ? "bg-paper font-semibold text-navy-950"
                    : "text-steel-700 hover:bg-paper hover:text-navy-950"
                }`}
              >
                <span>{option.label}</span>
                {selected && (
                  <Check
                    size={15}
                    className="shrink-0 text-orange-600"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
