import * as React from "react";
import { Accordion as AccordionPrimitive } from "radix-ui";
import { AnimatePresence, motion } from "motion/react";

type AccordionContextValue = {
  openValues: string[];
};

const AccordionContext = React.createContext<AccordionContextValue>({
  openValues: [],
});

const ItemContext = React.createContext<{ value: string }>({ value: "" });

export function Accordion(
  props: React.ComponentProps<typeof AccordionPrimitive.Root>,
) {
  const initial = Array.isArray(props.defaultValue)
    ? props.defaultValue
    : props.defaultValue
      ? [props.defaultValue]
      : [];

  const [internal, setInternal] = React.useState<string[]>(initial);

  const openValues =
  props.value !== undefined
    ? Array.isArray(props.value)
      ? props.value
      : props.value
        ? [props.value]
        : []
    : internal; // keep for logic
// (openValues is now used in context value, so no unused warning)

  const handleValueChange = (val: string | string[]) => {
    const next = Array.isArray(val) ? val : val ? [val] : [];
    setInternal(next);
    (props.onValueChange as ((v: typeof val) => void) | undefined)?.(val);
  };

  return (
    <AccordionContext.Provider value={{ openValues }}>
      <AccordionPrimitive.Root
        {...(props as React.ComponentProps<typeof AccordionPrimitive.Root>)}
        onValueChange={handleValueChange as never}
      />
    </AccordionContext.Provider>
  );
}

export function AccordionItem({
  value,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>) {
  return (
    <ItemContext.Provider value={{ value }}>
      <AccordionPrimitive.Item value={value} {...props} />
    </ItemContext.Provider>
  );
}

export const AccordionHeader = AccordionPrimitive.Header;
export const AccordionTrigger = AccordionPrimitive.Trigger;

export function AccordionContent({
  children,
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>) {
  const { openValues } = React.useContext(AccordionContext);
  const { value } = React.useContext(ItemContext);
  const isOpen = openValues.includes(value);

  return (
    <AccordionPrimitive.Content asChild forceMount {...props}>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden"
          >
            <div className={className}>{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </AccordionPrimitive.Content>
  );
}
