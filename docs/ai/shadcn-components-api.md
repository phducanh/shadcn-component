# shadcn/ui Component Descriptions and Props

Generated: 2026-04-03

Primary sources:
- `https://ui.shadcn.com/llms.txt`
- local `src/components/ui/*` source files

This file is optimized for AI retrieval. Each section contains the official component description and the local exported API with prop types extracted from source.

## Form

- Slug: `form`
- Docs: https://ui.shadcn.com/docs/components/form
- Local file: n/a
- Local status: `missing`
- Description: Building forms with React Hook Form and Zod validation.

### Exports

No local export metadata available for this component in the current repo.

## Field

- Slug: `field`
- Docs: https://ui.shadcn.com/docs/components/field
- Local file: `src/components/ui/field.tsx`
- Local status: `present`
- Description: Field component for form inputs with labels and error messages.

### Exports

#### FieldSet

- Props type: `React.ComponentProps<"fieldset">`
- Props signature: `{ className, ...props }: React.ComponentProps<"fieldset">`

#### FieldLegend

- Props type: `React.ComponentProps<"legend"> & { variant?: "legend" | "label" }`
- Props signature: `{
  className,
  variant = "legend",
  ...props
}: React.ComponentProps<"legend"> & { variant?: "legend" | "label" }`
- Defaults: `variant="legend"`

#### FieldGroup

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### Field

- Props type: `React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>`
- Props signature: `{
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof fieldVariants>`
- Defaults: `orientation="vertical"`

#### FieldContent

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### FieldLabel

- Props type: `React.ComponentProps<typeof Label>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof Label>`

#### FieldTitle

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### FieldDescription

- Props type: `React.ComponentProps<"p">`
- Props signature: `{ className, ...props }: React.ComponentProps<"p">`

#### FieldSeparator

- Props type: `React.ComponentProps<"div"> & {
  children?: React.ReactNode
}`
- Props signature: `{
  children,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  children?: React.ReactNode
}`

#### FieldError

- Props type: `React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>
}`
- Props signature: `{
  className,
  children,
  errors,
  ...props
}: React.ComponentProps<"div"> & {
  errors?: Array<{ message?: string } | undefined>
}`

## Button

- Slug: `button`
- Docs: https://ui.shadcn.com/docs/components/button
- Local file: `src/components/ui/button.tsx`
- Local status: `present`
- Description: Button component with multiple variants.

### Exports

#### Button

- Props type: `React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }`
- Props signature: `{
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }`
- Defaults: `variant="default"`, `size="default"`, `asChild=false`

## Button Group

- Slug: `button-group`
- Docs: https://ui.shadcn.com/docs/components/button-group
- Local file: `src/components/ui/button-group.tsx`
- Local status: `present`
- Description: Group multiple buttons together.

### Exports

#### ButtonGroup

- Props type: `React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>`
- Props signature: `{
  className,
  orientation,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof buttonGroupVariants>`

#### ButtonGroupText

- Props type: `React.ComponentProps<"div"> & {
  asChild?: boolean
}`
- Props signature: `{
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & {
  asChild?: boolean
}`
- Defaults: `asChild=false`

#### ButtonGroupSeparator

- Props type: `React.ComponentProps<typeof Separator>`
- Props signature: `{
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof Separator>`
- Defaults: `orientation="vertical"`

## Input

- Slug: `input`
- Docs: https://ui.shadcn.com/docs/components/input
- Local file: `src/components/ui/input.tsx`
- Local status: `present`
- Description: Text input component.

### Exports

#### Input

- Props type: `React.ComponentProps<"input">`
- Props signature: `{ className, type, ...props }: React.ComponentProps<"input">`

## Input Group

- Slug: `input-group`
- Docs: https://ui.shadcn.com/docs/components/input-group
- Local file: `src/components/ui/input-group.tsx`
- Local status: `present`
- Description: Input component with prefix and suffix addons.

### Exports

#### InputGroup

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### InputGroupAddon

- Props type: `React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>`
- Props signature: `{
  className,
  align = "inline-start",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof inputGroupAddonVariants>`
- Defaults: `align="inline-start"`

#### InputGroupButton

- Props type: `Omit<React.ComponentProps<typeof Button>, "size"> &
  VariantProps<typeof inputGroupButtonVariants>`
- Props signature: `{
  className,
  type = "button",
  variant = "ghost",
  size = "xs",
  ...props
}: Omit<React.ComponentProps<typeof Button>, "size"> &
  VariantProps<typeof inputGroupButtonVariants>`
- Defaults: `type="button"`, `variant="ghost"`, `size="xs"`

#### InputGroupText

- Props type: `React.ComponentProps<"span">`
- Props signature: `{ className, ...props }: React.ComponentProps<"span">`

#### InputGroupInput

- Props type: `React.ComponentProps<"input">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"input">`

#### InputGroupTextarea

- Props type: `React.ComponentProps<"textarea">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"textarea">`

## Input OTP

- Slug: `input-otp`
- Docs: https://ui.shadcn.com/docs/components/input-otp
- Local file: `src/components/ui/input-otp.tsx`
- Local status: `present`
- Description: One-time password input component.

### Exports

#### InputOTP

- Props type: `React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}`
- Props signature: `{
  className,
  containerClassName,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string
}`

#### InputOTPGroup

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### InputOTPSlot

- Props type: `React.ComponentProps<"div"> & {
  index: number
}`
- Props signature: `{
  index,
  className,
  ...props
}: React.ComponentProps<"div"> & {
  index: number
}`

#### InputOTPSeparator

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ ...props }: React.ComponentProps<"div">`

## Textarea

- Slug: `textarea`
- Docs: https://ui.shadcn.com/docs/components/textarea
- Local file: `src/components/ui/textarea.tsx`
- Local status: `present`
- Description: Multi-line text input component.

### Exports

#### Textarea

- Props type: `React.ComponentProps<"textarea">`
- Props signature: `{ className, ...props }: React.ComponentProps<"textarea">`

## Checkbox

- Slug: `checkbox`
- Docs: https://ui.shadcn.com/docs/components/checkbox
- Local file: `src/components/ui/checkbox.tsx`
- Local status: `present`
- Description: Checkbox input component.

### Exports

#### Checkbox

- Props type: `React.ComponentProps<typeof CheckboxPrimitive.Root>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof CheckboxPrimitive.Root>`

## Radio Group

- Slug: `radio-group`
- Docs: https://ui.shadcn.com/docs/components/radio-group
- Local file: `src/components/ui/radio-group.tsx`
- Local status: `present`
- Description: Radio button group component.

### Exports

#### RadioGroup

- Props type: `React.ComponentProps<typeof RadioGroupPrimitive.Root>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>`

#### RadioGroupItem

- Props type: `React.ComponentProps<typeof RadioGroupPrimitive.Item>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>`

## Select

- Slug: `select`
- Docs: https://ui.shadcn.com/docs/components/select
- Local file: `src/components/ui/select.tsx`
- Local status: `present`
- Description: Select dropdown component.

### Exports

#### Select

- Props type: `React.ComponentProps<typeof SelectPrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Root>`

#### SelectGroup

- Props type: `React.ComponentProps<typeof SelectPrimitive.Group>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Group>`

#### SelectValue

- Props type: `React.ComponentProps<typeof SelectPrimitive.Value>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Value>`

#### SelectTrigger

- Props type: `React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}`
- Props signature: `{
  className,
  size = "default",
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Trigger> & {
  size?: "sm" | "default"
}`
- Defaults: `size="default"`

#### SelectContent

- Props type: `React.ComponentProps<typeof SelectPrimitive.Content>`
- Props signature: `{
  className,
  children,
  position = "item-aligned",
  align = "center",
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Content>`
- Defaults: `position="item-aligned"`, `align="center"`

#### SelectLabel

- Props type: `React.ComponentProps<typeof SelectPrimitive.Label>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Label>`

#### SelectItem

- Props type: `React.ComponentProps<typeof SelectPrimitive.Item>`
- Props signature: `{
  className,
  children,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Item>`

#### SelectSeparator

- Props type: `React.ComponentProps<typeof SelectPrimitive.Separator>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.Separator>`

#### SelectScrollUpButton

- Props type: `React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollUpButton>`

#### SelectScrollDownButton

- Props type: `React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof SelectPrimitive.ScrollDownButton>`

## Native Select

- Slug: `native-select`
- Docs: https://ui.shadcn.com/docs/components/native-select
- Local file: `src/components/ui/native-select.tsx`
- Local status: `present`
- Description: Native select component.

### Exports

#### NativeSelect

- Props type: `NativeSelectProps`
- Props signature: `{
  className,
  size = "default",
  ...props
}: NativeSelectProps`
- Defaults: `size="default"`

#### NativeSelectOption

- Props type: `React.ComponentProps<"option">`
- Props signature: `{ ...props }: React.ComponentProps<"option">`

#### NativeSelectOptGroup

- Props type: `React.ComponentProps<"optgroup">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"optgroup">`

## Switch

- Slug: `switch`
- Docs: https://ui.shadcn.com/docs/components/switch
- Local file: `src/components/ui/switch.tsx`
- Local status: `present`
- Description: Toggle switch component.

### Exports

#### Switch

- Props type: `React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}`
- Props signature: `{
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & {
  size?: "sm" | "default"
}`
- Defaults: `size="default"`

## Slider

- Slug: `slider`
- Docs: https://ui.shadcn.com/docs/components/slider
- Local file: `src/components/ui/slider.tsx`
- Local status: `present`
- Description: Slider input component.

### Exports

#### Slider

- Props type: `React.ComponentProps<typeof SliderPrimitive.Root>`
- Props signature: `{
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root>`
- Defaults: `min=0`, `max=100`

## Calendar

- Slug: `calendar`
- Docs: https://ui.shadcn.com/docs/components/calendar
- Local file: `src/components/ui/calendar.tsx`
- Local status: `present`
- Description: Calendar component for date selection.

### Exports

#### Calendar

- Props type: `React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}`
- Props signature: `{
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = "label",
  buttonVariant = "ghost",
  locale,
  formatters,
  components,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>["variant"]
}`
- Defaults: `showOutsideDays=true`, `captionLayout="label"`, `buttonVariant="ghost"`

#### CalendarDayButton

- Props type: `React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }`
- Props signature: `{
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }`

## Date Picker

- Slug: `date-picker`
- Docs: https://ui.shadcn.com/docs/components/date-picker
- Local file: n/a
- Local status: `missing`
- Description: Date picker component combining input and calendar.

### Exports

No local export metadata available for this component in the current repo.

## Combobox

- Slug: `combobox`
- Docs: https://ui.shadcn.com/docs/components/combobox
- Local file: `src/components/ui/combobox.tsx`
- Local status: `present`
- Description: Searchable select component with autocomplete.

### Exports

#### ComboboxValue

- Props type: `ComboboxPrimitive.Value.Props`
- Props signature: `{ ...props }: ComboboxPrimitive.Value.Props`

#### ComboboxTrigger

- Props type: `ComboboxPrimitive.Trigger.Props`
- Props signature: `{
  className,
  children,
  ...props
}: ComboboxPrimitive.Trigger.Props`

#### ComboboxInput

- Props type: `ComboboxPrimitive.Input.Props & {
  showTrigger?: boolean
  showClear?: boolean
}`
- Props signature: `{
  className,
  children,
  disabled = false,
  showTrigger = true,
  showClear = false,
  ...props
}: ComboboxPrimitive.Input.Props & {
  showTrigger?: boolean
  showClear?: boolean
}`
- Defaults: `disabled=false`, `showTrigger=true`, `showClear=false`

#### ComboboxContent

- Props type: `ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >`
- Props signature: `{
  className,
  side = "bottom",
  sideOffset = 6,
  align = "start",
  alignOffset = 0,
  anchor,
  ...props
}: ComboboxPrimitive.Popup.Props &
  Pick<
    ComboboxPrimitive.Positioner.Props,
    "side" | "align" | "sideOffset" | "alignOffset" | "anchor"
  >`
- Defaults: `side="bottom"`, `sideOffset=6`, `align="start"`, `alignOffset=0`

#### ComboboxList

- Props type: `ComboboxPrimitive.List.Props`
- Props signature: `{ className, ...props }: ComboboxPrimitive.List.Props`

#### ComboboxItem

- Props type: `ComboboxPrimitive.Item.Props`
- Props signature: `{
  className,
  children,
  ...props
}: ComboboxPrimitive.Item.Props`

#### ComboboxGroup

- Props type: `ComboboxPrimitive.Group.Props`
- Props signature: `{ className, ...props }: ComboboxPrimitive.Group.Props`

#### ComboboxLabel

- Props type: `ComboboxPrimitive.GroupLabel.Props`
- Props signature: `{
  className,
  ...props
}: ComboboxPrimitive.GroupLabel.Props`

#### ComboboxCollection

- Props type: `ComboboxPrimitive.Collection.Props`
- Props signature: `{ ...props }: ComboboxPrimitive.Collection.Props`

#### ComboboxEmpty

- Props type: `ComboboxPrimitive.Empty.Props`
- Props signature: `{ className, ...props }: ComboboxPrimitive.Empty.Props`

#### ComboboxSeparator

- Props type: `ComboboxPrimitive.Separator.Props`
- Props signature: `{
  className,
  ...props
}: ComboboxPrimitive.Separator.Props`

#### ComboboxChips

- Props type: `React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
  ComboboxPrimitive.Chips.Props`
- Props signature: `{
  className,
  ...props
}: React.ComponentPropsWithRef<typeof ComboboxPrimitive.Chips> &
  ComboboxPrimitive.Chips.Props`

#### ComboboxChip

- Props type: `ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean
}`
- Props signature: `{
  className,
  children,
  showRemove = true,
  ...props
}: ComboboxPrimitive.Chip.Props & {
  showRemove?: boolean
}`
- Defaults: `showRemove=true`

#### ComboboxChipsInput

- Props type: `ComboboxPrimitive.Input.Props`
- Props signature: `{
  className,
  ...props
}: ComboboxPrimitive.Input.Props`

## Label

- Slug: `label`
- Docs: https://ui.shadcn.com/docs/components/label
- Local file: `src/components/ui/label.tsx`
- Local status: `present`
- Description: Form label component.

### Exports

#### Label

- Props type: `React.ComponentProps<typeof LabelPrimitive.Root>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof LabelPrimitive.Root>`

## Accordion

- Slug: `accordion`
- Docs: https://ui.shadcn.com/docs/components/accordion
- Local file: `src/components/ui/accordion.tsx`
- Local status: `present`
- Description: Collapsible accordion component.

### Exports

#### Accordion

- Props type: `React.ComponentProps<typeof AccordionPrimitive.Root>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Root>`

#### AccordionItem

- Props type: `React.ComponentProps<typeof AccordionPrimitive.Item>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Item>`

#### AccordionTrigger

- Props type: `React.ComponentProps<typeof AccordionPrimitive.Trigger>`
- Props signature: `{
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Trigger>`

#### AccordionContent

- Props type: `React.ComponentProps<typeof AccordionPrimitive.Content>`
- Props signature: `{
  className,
  children,
  ...props
}: React.ComponentProps<typeof AccordionPrimitive.Content>`

## Breadcrumb

- Slug: `breadcrumb`
- Docs: https://ui.shadcn.com/docs/components/breadcrumb
- Local file: `src/components/ui/breadcrumb.tsx`
- Local status: `present`
- Description: Breadcrumb navigation component.

### Exports

#### Breadcrumb

- Props type: `React.ComponentProps<"nav">`
- Props signature: `{ className, ...props }: React.ComponentProps<"nav">`

#### BreadcrumbList

- Props type: `React.ComponentProps<"ol">`
- Props signature: `{ className, ...props }: React.ComponentProps<"ol">`

#### BreadcrumbItem

- Props type: `React.ComponentProps<"li">`
- Props signature: `{ className, ...props }: React.ComponentProps<"li">`

#### BreadcrumbLink

- Props type: `React.ComponentProps<"a"> & {
  asChild?: boolean
}`
- Props signature: `{
  asChild,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
}`

#### BreadcrumbPage

- Props type: `React.ComponentProps<"span">`
- Props signature: `{ className, ...props }: React.ComponentProps<"span">`

#### BreadcrumbSeparator

- Props type: `React.ComponentProps<"li">`
- Props signature: `{
  children,
  className,
  ...props
}: React.ComponentProps<"li">`

#### BreadcrumbEllipsis

- Props type: `React.ComponentProps<"span">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"span">`

## Navigation Menu

- Slug: `navigation-menu`
- Docs: https://ui.shadcn.com/docs/components/navigation-menu
- Local file: `src/components/ui/navigation-menu.tsx`
- Local status: `present`
- Description: Accessible navigation menu with dropdowns.

### Exports

#### NavigationMenu

- Props type: `React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  viewport?: boolean
}`
- Props signature: `{
  className,
  children,
  viewport = true,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Root> & {
  viewport?: boolean
}`
- Defaults: `viewport=true`

#### NavigationMenuList

- Props type: `React.ComponentProps<typeof NavigationMenuPrimitive.List>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.List>`

#### NavigationMenuItem

- Props type: `React.ComponentProps<typeof NavigationMenuPrimitive.Item>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Item>`

#### NavigationMenuTrigger

- Props type: `React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>`
- Props signature: `{
  className,
  children,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Trigger>`

#### NavigationMenuContent

- Props type: `React.ComponentProps<typeof NavigationMenuPrimitive.Content>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Content>`

#### NavigationMenuViewport

- Props type: `React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Viewport>`

#### NavigationMenuLink

- Props type: `React.ComponentProps<typeof NavigationMenuPrimitive.Link>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Link>`

#### NavigationMenuIndicator

- Props type: `React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof NavigationMenuPrimitive.Indicator>`

## Sidebar

- Slug: `sidebar`
- Docs: https://ui.shadcn.com/docs/components/sidebar
- Local file: `src/components/ui/sidebar.tsx`
- Local status: `present`
- Description: Collapsible sidebar component for app layouts.

### Exports

#### SidebarProvider

- Props type: `React.ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}`
- Props signature: `{
  defaultOpen = true,
  open: openProp,
  onOpenChange: setOpenProp,
  className,
  style,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  defaultOpen?: boolean
  open?: boolean
  onOpenChange?: (open: boolean) => void
}`
- Defaults: `defaultOpen=true`

#### Sidebar

- Props type: `React.ComponentProps<"div"> & {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
}`
- Props signature: `{
  side = "left",
  variant = "sidebar",
  collapsible = "offcanvas",
  className,
  children,
  dir,
  ...props
}: React.ComponentProps<"div"> & {
  side?: "left" | "right"
  variant?: "sidebar" | "floating" | "inset"
  collapsible?: "offcanvas" | "icon" | "none"
}`
- Defaults: `side="left"`, `variant="sidebar"`, `collapsible="offcanvas"`

#### SidebarTrigger

- Props type: `React.ComponentProps<typeof Button>`
- Props signature: `{
  className,
  onClick,
  ...props
}: React.ComponentProps<typeof Button>`

#### SidebarRail

- Props type: `React.ComponentProps<"button">`
- Props signature: `{ className, ...props }: React.ComponentProps<"button">`

#### SidebarInset

- Props type: `React.ComponentProps<"main">`
- Props signature: `{ className, ...props }: React.ComponentProps<"main">`

#### SidebarInput

- Props type: `React.ComponentProps<typeof Input>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof Input>`

#### SidebarHeader

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### SidebarFooter

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### SidebarSeparator

- Props type: `React.ComponentProps<typeof Separator>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof Separator>`

#### SidebarContent

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### SidebarGroup

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### SidebarGroupLabel

- Props type: `React.ComponentProps<"div"> & { asChild?: boolean }`
- Props signature: `{
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> & { asChild?: boolean }`
- Defaults: `asChild=false`

#### SidebarGroupAction

- Props type: `React.ComponentProps<"button"> & { asChild?: boolean }`
- Props signature: `{
  className,
  asChild = false,
  ...props
}: React.ComponentProps<"button"> & { asChild?: boolean }`
- Defaults: `asChild=false`

#### SidebarGroupContent

- Props type: `React.ComponentProps<"div">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"div">`

#### SidebarMenu

- Props type: `React.ComponentProps<"ul">`
- Props signature: `{ className, ...props }: React.ComponentProps<"ul">`

#### SidebarMenuItem

- Props type: `React.ComponentProps<"li">`
- Props signature: `{ className, ...props }: React.ComponentProps<"li">`

#### SidebarMenuButton

- Props type: `React.ComponentProps<"button"> & {
  asChild?: boolean
  isActive?: boolean
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
} & VariantProps<typeof sidebarMenuButtonVariants>`
- Props signature: `{
  asChild = false,
  isActive = false,
  variant = "default",
  size = "default",
  tooltip,
  className,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  isActive?: boolean
  tooltip?: string | React.ComponentProps<typeof TooltipContent>
} & VariantProps<typeof sidebarMenuButtonVariants>`
- Defaults: `asChild=false`, `isActive=false`, `variant="default"`, `size="default"`

#### SidebarMenuAction

- Props type: `React.ComponentProps<"button"> & {
  asChild?: boolean
  showOnHover?: boolean
}`
- Props signature: `{
  className,
  asChild = false,
  showOnHover = false,
  ...props
}: React.ComponentProps<"button"> & {
  asChild?: boolean
  showOnHover?: boolean
}`
- Defaults: `asChild=false`, `showOnHover=false`

#### SidebarMenuBadge

- Props type: `React.ComponentProps<"div">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"div">`

#### SidebarMenuSkeleton

- Props type: `React.ComponentProps<"div"> & {
  showIcon?: boolean
}`
- Props signature: `{
  className,
  showIcon = false,
  ...props
}: React.ComponentProps<"div"> & {
  showIcon?: boolean
}`
- Defaults: `showIcon=false`

#### SidebarMenuSub

- Props type: `React.ComponentProps<"ul">`
- Props signature: `{ className, ...props }: React.ComponentProps<"ul">`

#### SidebarMenuSubItem

- Props type: `React.ComponentProps<"li">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"li">`

#### SidebarMenuSubButton

- Props type: `React.ComponentProps<"a"> & {
  asChild?: boolean
  size?: "sm" | "md"
  isActive?: boolean
}`
- Props signature: `{
  asChild = false,
  size = "md",
  isActive = false,
  className,
  ...props
}: React.ComponentProps<"a"> & {
  asChild?: boolean
  size?: "sm" | "md"
  isActive?: boolean
}`
- Defaults: `asChild=false`, `size="md"`, `isActive=false`

## Tabs

- Slug: `tabs`
- Docs: https://ui.shadcn.com/docs/components/tabs
- Local file: `src/components/ui/tabs.tsx`
- Local status: `present`
- Description: Tabbed interface component.

### Exports

#### Tabs

- Props type: `React.ComponentProps<typeof TabsPrimitive.Root>`
- Props signature: `{
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Root>`
- Defaults: `orientation="horizontal"`

#### TabsList

- Props type: `React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>`
- Props signature: `{
  className,
  variant = "default",
  ...props
}: React.ComponentProps<typeof TabsPrimitive.List> &
  VariantProps<typeof tabsListVariants>`
- Defaults: `variant="default"`

#### TabsTrigger

- Props type: `React.ComponentProps<typeof TabsPrimitive.Trigger>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Trigger>`

#### TabsContent

- Props type: `React.ComponentProps<typeof TabsPrimitive.Content>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof TabsPrimitive.Content>`

## Separator

- Slug: `separator`
- Docs: https://ui.shadcn.com/docs/components/separator
- Local file: `src/components/ui/separator.tsx`
- Local status: `present`
- Description: Visual divider between content sections.

### Exports

#### Separator

- Props type: `React.ComponentProps<typeof SeparatorPrimitive.Root>`
- Props signature: `{
  className,
  orientation = "horizontal",
  decorative = true,
  ...props
}: React.ComponentProps<typeof SeparatorPrimitive.Root>`
- Defaults: `orientation="horizontal"`, `decorative=true`

## Scroll Area

- Slug: `scroll-area`
- Docs: https://ui.shadcn.com/docs/components/scroll-area
- Local file: `src/components/ui/scroll-area.tsx`
- Local status: `present`
- Description: Custom scrollable area with styled scrollbars.

### Exports

#### ScrollArea

- Props type: `React.ComponentProps<typeof ScrollAreaPrimitive.Root>`
- Props signature: `{
  className,
  children,
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.Root>`

#### ScrollBar

- Props type: `React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>`
- Props signature: `{
  className,
  orientation = "vertical",
  ...props
}: React.ComponentProps<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>`
- Defaults: `orientation="vertical"`

## Resizable

- Slug: `resizable`
- Docs: https://ui.shadcn.com/docs/components/resizable
- Local file: `src/components/ui/resizable.tsx`
- Local status: `present`
- Description: Resizable panel layout component.

### Exports

#### ResizablePanelGroup

- Props type: `ResizablePrimitive.GroupProps`
- Props signature: `{
  className,
  ...props
}: ResizablePrimitive.GroupProps`

#### ResizablePanel

- Props type: `ResizablePrimitive.PanelProps`
- Props signature: `{ ...props }: ResizablePrimitive.PanelProps`

#### ResizableHandle

- Props type: `ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean
}`
- Props signature: `{
  withHandle,
  className,
  ...props
}: ResizablePrimitive.SeparatorProps & {
  withHandle?: boolean
}`

## Pagination

- Slug: `pagination`
- Docs: https://ui.shadcn.com/docs/components/pagination
- Local file: `src/components/ui/pagination.tsx`
- Local status: `present`
- Description: Pagination component for lists and tables.

### Exports

#### Pagination

- Props type: `React.ComponentProps<"nav">`
- Props signature: `{ className, ...props }: React.ComponentProps<"nav">`

#### PaginationContent

- Props type: `React.ComponentProps<"ul">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"ul">`

#### PaginationItem

- Props type: `React.ComponentProps<"li">`
- Props signature: `{ ...props }: React.ComponentProps<"li">`

#### PaginationLink

- Props type: `PaginationLinkProps`
- Props signature: `{
  className,
  isActive,
  size = "icon",
  ...props
}: PaginationLinkProps`
- Defaults: `size="icon"`

#### PaginationPrevious

- Props type: `React.ComponentProps<typeof PaginationLink> & { text?: string }`
- Props signature: `{
  className,
  text = "Previous",
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }`
- Defaults: `text="Previous"`

#### PaginationNext

- Props type: `React.ComponentProps<typeof PaginationLink> & { text?: string }`
- Props signature: `{
  className,
  text = "Next",
  ...props
}: React.ComponentProps<typeof PaginationLink> & { text?: string }`
- Defaults: `text="Next"`

#### PaginationEllipsis

- Props type: `React.ComponentProps<"span">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"span">`

## Dialog

- Slug: `dialog`
- Docs: https://ui.shadcn.com/docs/components/dialog
- Local file: `src/components/ui/dialog.tsx`
- Local status: `present`
- Description: Modal dialog component.

### Exports

#### Dialog

- Props type: `React.ComponentProps<typeof DialogPrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Root>`

#### DialogTrigger

- Props type: `React.ComponentProps<typeof DialogPrimitive.Trigger>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Trigger>`

#### DialogPortal

- Props type: `React.ComponentProps<typeof DialogPrimitive.Portal>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Portal>`

#### DialogClose

- Props type: `React.ComponentProps<typeof DialogPrimitive.Close>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Close>`

#### DialogOverlay

- Props type: `React.ComponentProps<typeof DialogPrimitive.Overlay>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Overlay>`

#### DialogContent

- Props type: `React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
}`
- Props signature: `{
  className,
  children,
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Content> & {
  showCloseButton?: boolean
}`
- Defaults: `showCloseButton=true`

#### DialogHeader

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### DialogFooter

- Props type: `React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}`
- Props signature: `{
  className,
  showCloseButton = false,
  children,
  ...props
}: React.ComponentProps<"div"> & {
  showCloseButton?: boolean
}`
- Defaults: `showCloseButton=false`

#### DialogTitle

- Props type: `React.ComponentProps<typeof DialogPrimitive.Title>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Title>`

#### DialogDescription

- Props type: `React.ComponentProps<typeof DialogPrimitive.Description>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof DialogPrimitive.Description>`

## Alert Dialog

- Slug: `alert-dialog`
- Docs: https://ui.shadcn.com/docs/components/alert-dialog
- Local file: `src/components/ui/alert-dialog.tsx`
- Local status: `present`
- Description: Alert dialog for confirmation prompts.

### Exports

#### AlertDialog

- Props type: `React.ComponentProps<typeof AlertDialogPrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Root>`

#### AlertDialogTrigger

- Props type: `React.ComponentProps<typeof AlertDialogPrimitive.Trigger>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Trigger>`

#### AlertDialogPortal

- Props type: `React.ComponentProps<typeof AlertDialogPrimitive.Portal>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Portal>`

#### AlertDialogOverlay

- Props type: `React.ComponentProps<typeof AlertDialogPrimitive.Overlay>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Overlay>`

#### AlertDialogContent

- Props type: `React.ComponentProps<typeof AlertDialogPrimitive.Content> & {
  size?: "default" | "sm"
}`
- Props signature: `{
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Content> & {
  size?: "default" | "sm"
}`
- Defaults: `size="default"`

#### AlertDialogHeader

- Props type: `React.ComponentProps<"div">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"div">`

#### AlertDialogFooter

- Props type: `React.ComponentProps<"div">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"div">`

#### AlertDialogMedia

- Props type: `React.ComponentProps<"div">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"div">`

#### AlertDialogTitle

- Props type: `React.ComponentProps<typeof AlertDialogPrimitive.Title>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Title>`

#### AlertDialogDescription

- Props type: `React.ComponentProps<typeof AlertDialogPrimitive.Description>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Description>`

#### AlertDialogAction

- Props type: `React.ComponentProps<typeof AlertDialogPrimitive.Action> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">`
- Props signature: `{
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Action> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">`
- Defaults: `variant="default"`, `size="default"`

#### AlertDialogCancel

- Props type: `React.ComponentProps<typeof AlertDialogPrimitive.Cancel> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">`
- Props signature: `{
  className,
  variant = "outline",
  size = "default",
  ...props
}: React.ComponentProps<typeof AlertDialogPrimitive.Cancel> &
  Pick<React.ComponentProps<typeof Button>, "variant" | "size">`
- Defaults: `variant="outline"`, `size="default"`

## Sheet

- Slug: `sheet`
- Docs: https://ui.shadcn.com/docs/components/sheet
- Local file: `src/components/ui/sheet.tsx`
- Local status: `present`
- Description: Slide-out panel component (drawer).

### Exports

#### Sheet

- Props type: `React.ComponentProps<typeof SheetPrimitive.Root>`
- Props signature: `{ ...props }: React.ComponentProps<typeof SheetPrimitive.Root>`

#### SheetTrigger

- Props type: `React.ComponentProps<typeof SheetPrimitive.Trigger>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Trigger>`

#### SheetClose

- Props type: `React.ComponentProps<typeof SheetPrimitive.Close>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Close>`

#### SheetContent

- Props type: `React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
}`
- Props signature: `{
  className,
  children,
  side = "right",
  showCloseButton = true,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
  showCloseButton?: boolean
}`
- Defaults: `side="right"`, `showCloseButton=true`

#### SheetHeader

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### SheetFooter

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### SheetTitle

- Props type: `React.ComponentProps<typeof SheetPrimitive.Title>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Title>`

#### SheetDescription

- Props type: `React.ComponentProps<typeof SheetPrimitive.Description>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof SheetPrimitive.Description>`

## Drawer

- Slug: `drawer`
- Docs: https://ui.shadcn.com/docs/components/drawer
- Local file: `src/components/ui/drawer.tsx`
- Local status: `present`
- Description: Mobile-friendly drawer component using Vaul.

### Exports

#### Drawer

- Props type: `React.ComponentProps<typeof DrawerPrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Root>`

#### DrawerTrigger

- Props type: `React.ComponentProps<typeof DrawerPrimitive.Trigger>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Trigger>`

#### DrawerPortal

- Props type: `React.ComponentProps<typeof DrawerPrimitive.Portal>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Portal>`

#### DrawerClose

- Props type: `React.ComponentProps<typeof DrawerPrimitive.Close>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Close>`

#### DrawerOverlay

- Props type: `React.ComponentProps<typeof DrawerPrimitive.Overlay>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Overlay>`

#### DrawerContent

- Props type: `React.ComponentProps<typeof DrawerPrimitive.Content>`
- Props signature: `{
  className,
  children,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Content>`

#### DrawerHeader

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### DrawerFooter

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### DrawerTitle

- Props type: `React.ComponentProps<typeof DrawerPrimitive.Title>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Title>`

#### DrawerDescription

- Props type: `React.ComponentProps<typeof DrawerPrimitive.Description>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof DrawerPrimitive.Description>`

## Popover

- Slug: `popover`
- Docs: https://ui.shadcn.com/docs/components/popover
- Local file: `src/components/ui/popover.tsx`
- Local status: `present`
- Description: Floating popover component.

### Exports

#### Popover

- Props type: `React.ComponentProps<typeof PopoverPrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Root>`

#### PopoverTrigger

- Props type: `React.ComponentProps<typeof PopoverPrimitive.Trigger>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Trigger>`

#### PopoverContent

- Props type: `React.ComponentProps<typeof PopoverPrimitive.Content>`
- Props signature: `{
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Content>`
- Defaults: `align="center"`, `sideOffset=4`

#### PopoverAnchor

- Props type: `React.ComponentProps<typeof PopoverPrimitive.Anchor>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof PopoverPrimitive.Anchor>`

#### PopoverHeader

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### PopoverTitle

- Props type: `React.ComponentProps<"h2">`
- Props signature: `{ className, ...props }: React.ComponentProps<"h2">`

#### PopoverDescription

- Props type: `React.ComponentProps<"p">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"p">`

## Tooltip

- Slug: `tooltip`
- Docs: https://ui.shadcn.com/docs/components/tooltip
- Local file: `src/components/ui/tooltip.tsx`
- Local status: `present`
- Description: Tooltip component for additional context.

### Exports

#### TooltipProvider

- Props type: `React.ComponentProps<typeof TooltipPrimitive.Provider>`
- Props signature: `{
  delayDuration = 0,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>`
- Defaults: `delayDuration=0`

#### Tooltip

- Props type: `React.ComponentProps<typeof TooltipPrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>`

#### TooltipTrigger

- Props type: `React.ComponentProps<typeof TooltipPrimitive.Trigger>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>`

#### TooltipContent

- Props type: `React.ComponentProps<typeof TooltipPrimitive.Content>`
- Props signature: `{
  className,
  sideOffset = 0,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>`
- Defaults: `sideOffset=0`

## Hover Card

- Slug: `hover-card`
- Docs: https://ui.shadcn.com/docs/components/hover-card
- Local file: `src/components/ui/hover-card.tsx`
- Local status: `present`
- Description: Card that appears on hover.

### Exports

#### HoverCard

- Props type: `React.ComponentProps<typeof HoverCardPrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Root>`

#### HoverCardTrigger

- Props type: `React.ComponentProps<typeof HoverCardPrimitive.Trigger>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Trigger>`

#### HoverCardContent

- Props type: `React.ComponentProps<typeof HoverCardPrimitive.Content>`
- Props signature: `{
  className,
  align = "center",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof HoverCardPrimitive.Content>`
- Defaults: `align="center"`, `sideOffset=4`

## Context Menu

- Slug: `context-menu`
- Docs: https://ui.shadcn.com/docs/components/context-menu
- Local file: `src/components/ui/context-menu.tsx`
- Local status: `present`
- Description: Right-click context menu.

### Exports

#### ContextMenu

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Root>`

#### ContextMenuTrigger

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.Trigger>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Trigger>`

#### ContextMenuGroup

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.Group>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Group>`

#### ContextMenuPortal

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.Portal>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Portal>`

#### ContextMenuSub

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.Sub>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Sub>`

#### ContextMenuRadioGroup

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioGroup>`

#### ContextMenuContent

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
}`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Content> & {
  side?: "top" | "right" | "bottom" | "left"
}`

#### ContextMenuItem

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}`
- Props signature: `{
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}`
- Defaults: `variant="default"`

#### ContextMenuSubTrigger

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubTrigger> & {
  inset?: boolean
}`

#### ContextMenuSubContent

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.SubContent>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.SubContent>`

#### ContextMenuCheckboxItem

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.CheckboxItem> & {
  inset?: boolean
}`

#### ContextMenuRadioItem

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.RadioItem> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.RadioItem> & {
  inset?: boolean
}`

#### ContextMenuLabel

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.Label> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  inset,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Label> & {
  inset?: boolean
}`

#### ContextMenuSeparator

- Props type: `React.ComponentProps<typeof ContextMenuPrimitive.Separator>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof ContextMenuPrimitive.Separator>`

#### ContextMenuShortcut

- Props type: `React.ComponentProps<"span">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"span">`

## Dropdown Menu

- Slug: `dropdown-menu`
- Docs: https://ui.shadcn.com/docs/components/dropdown-menu
- Local file: `src/components/ui/dropdown-menu.tsx`
- Local status: `present`
- Description: Dropdown menu component.

### Exports

#### DropdownMenu

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>`

#### DropdownMenuPortal

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.Portal>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Portal>`

#### DropdownMenuTrigger

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>`

#### DropdownMenuContent

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.Content>`
- Props signature: `{
  className,
  align = "start",
  sideOffset = 4,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>`
- Defaults: `align="start"`, `sideOffset=4`

#### DropdownMenuGroup

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.Group>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Group>`

#### DropdownMenuItem

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}`
- Props signature: `{
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}`
- Defaults: `variant="default"`

#### DropdownMenuCheckboxItem

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.CheckboxItem> & {
  inset?: boolean
}`

#### DropdownMenuRadioGroup

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioGroup>`

#### DropdownMenuRadioItem

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.RadioItem> & {
  inset?: boolean
}`

#### DropdownMenuLabel

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  inset,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Label> & {
  inset?: boolean
}`

#### DropdownMenuSeparator

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.Separator>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Separator>`

#### DropdownMenuShortcut

- Props type: `React.ComponentProps<"span">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"span">`

#### DropdownMenuSub

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.Sub>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Sub>`

#### DropdownMenuSubTrigger

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubTrigger> & {
  inset?: boolean
}`

#### DropdownMenuSubContent

- Props type: `React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.SubContent>`

## Menubar

- Slug: `menubar`
- Docs: https://ui.shadcn.com/docs/components/menubar
- Local file: `src/components/ui/menubar.tsx`
- Local status: `present`
- Description: Horizontal menubar component.

### Exports

#### Menubar

- Props type: `React.ComponentProps<typeof MenubarPrimitive.Root>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Root>`

#### MenubarMenu

- Props type: `React.ComponentProps<typeof MenubarPrimitive.Menu>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Menu>`

#### MenubarGroup

- Props type: `React.ComponentProps<typeof MenubarPrimitive.Group>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Group>`

#### MenubarPortal

- Props type: `React.ComponentProps<typeof MenubarPrimitive.Portal>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Portal>`

#### MenubarRadioGroup

- Props type: `React.ComponentProps<typeof MenubarPrimitive.RadioGroup>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioGroup>`

#### MenubarTrigger

- Props type: `React.ComponentProps<typeof MenubarPrimitive.Trigger>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Trigger>`

#### MenubarContent

- Props type: `React.ComponentProps<typeof MenubarPrimitive.Content>`
- Props signature: `{
  className,
  align = "start",
  alignOffset = -4,
  sideOffset = 8,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Content>`
- Defaults: `align="start"`, `alignOffset=-4`, `sideOffset=8`

#### MenubarItem

- Props type: `React.ComponentProps<typeof MenubarPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}`
- Props signature: `{
  className,
  inset,
  variant = "default",
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Item> & {
  inset?: boolean
  variant?: "default" | "destructive"
}`
- Defaults: `variant="default"`

#### MenubarCheckboxItem

- Props type: `React.ComponentProps<typeof MenubarPrimitive.CheckboxItem> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  children,
  checked,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.CheckboxItem> & {
  inset?: boolean
}`

#### MenubarRadioItem

- Props type: `React.ComponentProps<typeof MenubarPrimitive.RadioItem> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  children,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.RadioItem> & {
  inset?: boolean
}`

#### MenubarLabel

- Props type: `React.ComponentProps<typeof MenubarPrimitive.Label> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  inset,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Label> & {
  inset?: boolean
}`

#### MenubarSeparator

- Props type: `React.ComponentProps<typeof MenubarPrimitive.Separator>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Separator>`

#### MenubarShortcut

- Props type: `React.ComponentProps<"span">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"span">`

#### MenubarSub

- Props type: `React.ComponentProps<typeof MenubarPrimitive.Sub>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.Sub>`

#### MenubarSubTrigger

- Props type: `React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & {
  inset?: boolean
}`
- Props signature: `{
  className,
  inset,
  children,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubTrigger> & {
  inset?: boolean
}`

#### MenubarSubContent

- Props type: `React.ComponentProps<typeof MenubarPrimitive.SubContent>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof MenubarPrimitive.SubContent>`

## Command

- Slug: `command`
- Docs: https://ui.shadcn.com/docs/components/command
- Local file: `src/components/ui/command.tsx`
- Local status: `present`
- Description: Command palette component.

### Exports

#### Command

- Props type: `React.ComponentProps<typeof CommandPrimitive>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive>`

#### CommandDialog

- Props type: `React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}`
- Props signature: `{
  title = "Command Palette",
  description = "Search for a command to run...",
  children,
  className,
  showCloseButton = false,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}`
- Defaults: `title="Command Palette"`, `description="Search for a command to run..."`, `showCloseButton=false`

#### CommandInput

- Props type: `React.ComponentProps<typeof CommandPrimitive.Input>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Input>`

#### CommandList

- Props type: `React.ComponentProps<typeof CommandPrimitive.List>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.List>`

#### CommandEmpty

- Props type: `React.ComponentProps<typeof CommandPrimitive.Empty>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Empty>`

#### CommandGroup

- Props type: `React.ComponentProps<typeof CommandPrimitive.Group>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Group>`

#### CommandSeparator

- Props type: `React.ComponentProps<typeof CommandPrimitive.Separator>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Separator>`

#### CommandItem

- Props type: `React.ComponentProps<typeof CommandPrimitive.Item>`
- Props signature: `{
  className,
  children,
  ...props
}: React.ComponentProps<typeof CommandPrimitive.Item>`

#### CommandShortcut

- Props type: `React.ComponentProps<"span">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"span">`

## Alert

- Slug: `alert`
- Docs: https://ui.shadcn.com/docs/components/alert
- Local file: `src/components/ui/alert.tsx`
- Local status: `present`
- Description: Alert component for messages and notifications.

### Exports

#### Alert

- Props type: `React.ComponentProps<"div"> & VariantProps<typeof alertVariants>`
- Props signature: `{
  className,
  variant,
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof alertVariants>`

#### AlertTitle

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### AlertDescription

- Props type: `React.ComponentProps<"div">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"div">`

#### AlertAction

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

## Toast

- Slug: `toast`
- Docs: https://ui.shadcn.com/docs/components/toast
- Local file: n/a
- Local status: `missing`
- Description: Toast notification component using Sonner.

### Exports

No local export metadata available for this component in the current repo.

## Sonner

- Slug: `sonner`
- Docs: https://ui.shadcn.com/docs/components/sonner
- Local file: `src/components/ui/sonner.tsx`
- Local status: `present`
- Description: Toast wrapper used in the current repo.

### Exports

No local export metadata available for this component in the current repo.

## Progress

- Slug: `progress`
- Docs: https://ui.shadcn.com/docs/components/progress
- Local file: `src/components/ui/progress.tsx`
- Local status: `present`
- Description: Progress bar component.

### Exports

#### Progress

- Props type: `React.ComponentProps<typeof ProgressPrimitive.Root>`
- Props signature: `{
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>`

## Spinner

- Slug: `spinner`
- Docs: https://ui.shadcn.com/docs/components/spinner
- Local file: `src/components/ui/spinner.tsx`
- Local status: `present`
- Description: Loading spinner component.

### Exports

#### Spinner

- Props type: `React.ComponentProps<"svg">`
- Props signature: `{ className, ...props }: React.ComponentProps<"svg">`

## Skeleton

- Slug: `skeleton`
- Docs: https://ui.shadcn.com/docs/components/skeleton
- Local file: `src/components/ui/skeleton.tsx`
- Local status: `present`
- Description: Skeleton loading placeholder.

### Exports

#### Skeleton

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

## Badge

- Slug: `badge`
- Docs: https://ui.shadcn.com/docs/components/badge
- Local file: `src/components/ui/badge.tsx`
- Local status: `present`
- Description: Badge component for labels and status indicators.

### Exports

#### Badge

- Props type: `React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }`
- Props signature: `{
  className,
  variant = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"span"> &
  VariantProps<typeof badgeVariants> & { asChild?: boolean }`
- Defaults: `variant="default"`, `asChild=false`

## Empty

- Slug: `empty`
- Docs: https://ui.shadcn.com/docs/components/empty
- Local file: `src/components/ui/empty.tsx`
- Local status: `present`
- Description: Empty state component for no data scenarios.

### Exports

#### Empty

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### EmptyHeader

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### EmptyMedia

- Props type: `React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>`
- Props signature: `{
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof emptyMediaVariants>`
- Defaults: `variant="default"`

#### EmptyTitle

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### EmptyDescription

- Props type: `React.ComponentProps<"p">`
- Props signature: `{ className, ...props }: React.ComponentProps<"p">`

#### EmptyContent

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

## Avatar

- Slug: `avatar`
- Docs: https://ui.shadcn.com/docs/components/avatar
- Local file: `src/components/ui/avatar.tsx`
- Local status: `present`
- Description: Avatar component for user profiles.

### Exports

#### Avatar

- Props type: `React.ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: "default" | "sm" | "lg"
}`
- Props signature: `{
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Root> & {
  size?: "default" | "sm" | "lg"
}`
- Defaults: `size="default"`

#### AvatarImage

- Props type: `React.ComponentProps<typeof AvatarPrimitive.Image>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Image>`

#### AvatarFallback

- Props type: `React.ComponentProps<typeof AvatarPrimitive.Fallback>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof AvatarPrimitive.Fallback>`

#### AvatarBadge

- Props type: `React.ComponentProps<"span">`
- Props signature: `{ className, ...props }: React.ComponentProps<"span">`

#### AvatarGroup

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### AvatarGroupCount

- Props type: `React.ComponentProps<"div">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"div">`

## Card

- Slug: `card`
- Docs: https://ui.shadcn.com/docs/components/card
- Local file: `src/components/ui/card.tsx`
- Local status: `present`
- Description: Card container component.

### Exports

#### Card

- Props type: `React.ComponentProps<"div"> & { size?: "default" | "sm" }`
- Props signature: `{
  className,
  size = "default",
  ...props
}: React.ComponentProps<"div"> & { size?: "default" | "sm" }`
- Defaults: `size="default"`

#### CardHeader

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### CardTitle

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### CardDescription

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### CardAction

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### CardContent

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### CardFooter

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

## Table

- Slug: `table`
- Docs: https://ui.shadcn.com/docs/components/table
- Local file: `src/components/ui/table.tsx`
- Local status: `present`
- Description: Table component for displaying data.

### Exports

#### Table

- Props type: `React.ComponentProps<"table">`
- Props signature: `{ className, ...props }: React.ComponentProps<"table">`

#### TableHeader

- Props type: `React.ComponentProps<"thead">`
- Props signature: `{ className, ...props }: React.ComponentProps<"thead">`

#### TableBody

- Props type: `React.ComponentProps<"tbody">`
- Props signature: `{ className, ...props }: React.ComponentProps<"tbody">`

#### TableFooter

- Props type: `React.ComponentProps<"tfoot">`
- Props signature: `{ className, ...props }: React.ComponentProps<"tfoot">`

#### TableRow

- Props type: `React.ComponentProps<"tr">`
- Props signature: `{ className, ...props }: React.ComponentProps<"tr">`

#### TableHead

- Props type: `React.ComponentProps<"th">`
- Props signature: `{ className, ...props }: React.ComponentProps<"th">`

#### TableCell

- Props type: `React.ComponentProps<"td">`
- Props signature: `{ className, ...props }: React.ComponentProps<"td">`

#### TableCaption

- Props type: `React.ComponentProps<"caption">`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<"caption">`

## Data Table

- Slug: `data-table`
- Docs: https://ui.shadcn.com/docs/components/data-table
- Local file: n/a
- Local status: `missing`
- Description: Advanced data table with sorting, filtering, and pagination.

### Exports

No local export metadata available for this component in the current repo.

## Chart

- Slug: `chart`
- Docs: https://ui.shadcn.com/docs/components/chart
- Local file: `src/components/ui/chart.tsx`
- Local status: `present`
- Description: Chart components using Recharts.

### Exports

#### ChartContainer

- Props type: `React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"]
  initialDimension?: {
    width: number
    height: number
  }
}`
- Props signature: `{
  id,
  className,
  children,
  config,
  initialDimension = INITIAL_DIMENSION,
  ...props
}: React.ComponentProps<"div"> & {
  config: ChartConfig
  children: React.ComponentProps<
    typeof RechartsPrimitive.ResponsiveContainer
  >["children"]
  initialDimension?: {
    width: number
    height: number
  }
}`
- Defaults: `initialDimension=INITIAL_DIMENSION`

#### ChartTooltipContent

- Props type: `React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
  React.ComponentProps<"div"> & {
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: "line" | "dot" | "dashed"
    nameKey?: string
    labelKey?: string
  } & Omit<
    RechartsPrimitive.DefaultTooltipContentProps<
      TooltipValueType,
      TooltipNameType
    >,
    "accessibilityLayer"
  >`
- Props signature: `{
  active,
  payload,
  className,
  indicator = "dot",
  hideLabel = false,
  hideIndicator = false,
  label,
  labelFormatter,
  labelClassName,
  formatter,
  color,
  nameKey,
  labelKey,
}: React.ComponentProps<typeof RechartsPrimitive.Tooltip> &
  React.ComponentProps<"div"> & {
    hideLabel?: boolean
    hideIndicator?: boolean
    indicator?: "line" | "dot" | "dashed"
    nameKey?: string
    labelKey?: string
  } & Omit<
    RechartsPrimitive.DefaultTooltipContentProps<
      TooltipValueType,
      TooltipNameType
    >,
    "accessibilityLayer"
  >`
- Defaults: `indicator="dot"`, `hideLabel=false`, `hideIndicator=false`

#### ChartLegendContent

- Props type: `React.ComponentProps<"div"> & {
  hideIcon?: boolean
  nameKey?: string
} & RechartsPrimitive.DefaultLegendContentProps`
- Props signature: `{
  className,
  hideIcon = false,
  payload,
  verticalAlign = "bottom",
  nameKey,
}: React.ComponentProps<"div"> & {
  hideIcon?: boolean
  nameKey?: string
} & RechartsPrimitive.DefaultLegendContentProps`
- Defaults: `hideIcon=false`, `verticalAlign="bottom"`

## Carousel

- Slug: `carousel`
- Docs: https://ui.shadcn.com/docs/components/carousel
- Local file: `src/components/ui/carousel.tsx`
- Local status: `present`
- Description: Carousel component using Embla Carousel.

### Exports

#### Carousel

- Props type: `React.ComponentProps<"div"> & CarouselProps`
- Props signature: `{
  orientation = "horizontal",
  opts,
  setApi,
  plugins,
  className,
  children,
  ...props
}: React.ComponentProps<"div"> & CarouselProps`
- Defaults: `orientation="horizontal"`

#### CarouselContent

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### CarouselItem

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### CarouselPrevious

- Props type: `React.ComponentProps<typeof Button>`
- Props signature: `{
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof Button>`
- Defaults: `variant="outline"`, `size="icon-sm"`

#### CarouselNext

- Props type: `React.ComponentProps<typeof Button>`
- Props signature: `{
  className,
  variant = "outline",
  size = "icon-sm",
  ...props
}: React.ComponentProps<typeof Button>`
- Defaults: `variant="outline"`, `size="icon-sm"`

## Aspect Ratio

- Slug: `aspect-ratio`
- Docs: https://ui.shadcn.com/docs/components/aspect-ratio
- Local file: `src/components/ui/aspect-ratio.tsx`
- Local status: `present`
- Description: Container that maintains aspect ratio.

### Exports

#### AspectRatio

- Props type: `React.ComponentProps<typeof AspectRatioPrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof AspectRatioPrimitive.Root>`

## Typography

- Slug: `typography`
- Docs: https://ui.shadcn.com/docs/components/typography
- Local file: n/a
- Local status: `missing`
- Description: Typography styles and components.

### Exports

No local export metadata available for this component in the current repo.

## Item

- Slug: `item`
- Docs: https://ui.shadcn.com/docs/components/item
- Local file: `src/components/ui/item.tsx`
- Local status: `present`
- Description: Generic item component for lists and menus.

### Exports

#### ItemGroup

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### ItemSeparator

- Props type: `React.ComponentProps<typeof Separator>`
- Props signature: `{
  className,
  ...props
}: React.ComponentProps<typeof Separator>`

#### Item

- Props type: `React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }`
- Props signature: `{
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof itemVariants> & { asChild?: boolean }`
- Defaults: `variant="default"`, `size="default"`, `asChild=false`

#### ItemMedia

- Props type: `React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>`
- Props signature: `{
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"div"> & VariantProps<typeof itemMediaVariants>`
- Defaults: `variant="default"`

#### ItemContent

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### ItemTitle

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### ItemDescription

- Props type: `React.ComponentProps<"p">`
- Props signature: `{ className, ...props }: React.ComponentProps<"p">`

#### ItemActions

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### ItemHeader

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

#### ItemFooter

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

## Kbd

- Slug: `kbd`
- Docs: https://ui.shadcn.com/docs/components/kbd
- Local file: `src/components/ui/kbd.tsx`
- Local status: `present`
- Description: Keyboard shortcut display component.

### Exports

#### Kbd

- Props type: `React.ComponentProps<"kbd">`
- Props signature: `{ className, ...props }: React.ComponentProps<"kbd">`

#### KbdGroup

- Props type: `React.ComponentProps<"div">`
- Props signature: `{ className, ...props }: React.ComponentProps<"div">`

## Collapsible

- Slug: `collapsible`
- Docs: https://ui.shadcn.com/docs/components/collapsible
- Local file: `src/components/ui/collapsible.tsx`
- Local status: `present`
- Description: Collapsible container component.

### Exports

#### Collapsible

- Props type: `React.ComponentProps<typeof CollapsiblePrimitive.Root>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.Root>`

#### CollapsibleTrigger

- Props type: `React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleTrigger>`

#### CollapsibleContent

- Props type: `React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>`
- Props signature: `{
  ...props
}: React.ComponentProps<typeof CollapsiblePrimitive.CollapsibleContent>`

## Toggle

- Slug: `toggle`
- Docs: https://ui.shadcn.com/docs/components/toggle
- Local file: `src/components/ui/toggle.tsx`
- Local status: `present`
- Description: Toggle button component.

### Exports

#### Toggle

- Props type: `React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>`
- Props signature: `{
  className,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof TogglePrimitive.Root> &
  VariantProps<typeof toggleVariants>`
- Defaults: `variant="default"`, `size="default"`

## Toggle Group

- Slug: `toggle-group`
- Docs: https://ui.shadcn.com/docs/components/toggle-group
- Local file: `src/components/ui/toggle-group.tsx`
- Local status: `present`
- Description: Group of toggle buttons.

### Exports

#### ToggleGroup

- Props type: `React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }`
- Props signature: `{
  className,
  variant,
  size,
  spacing = 0,
  orientation = "horizontal",
  children,
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Root> &
  VariantProps<typeof toggleVariants> & {
    spacing?: number
    orientation?: "horizontal" | "vertical"
  }`
- Defaults: `spacing=0`, `orientation="horizontal"`

#### ToggleGroupItem

- Props type: `React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleVariants>`
- Props signature: `{
  className,
  children,
  variant = "default",
  size = "default",
  ...props
}: React.ComponentProps<typeof ToggleGroupPrimitive.Item> &
  VariantProps<typeof toggleVariants>`
- Defaults: `variant="default"`, `size="default"`

## Direction

- Slug: `direction`
- Docs: https://ui.shadcn.com/docs/components/direction
- Local file: `src/components/ui/direction.tsx`
- Local status: `present`
- Description: RTL and direction helper component.

### Exports

#### DirectionProvider

- Props type: `React.ComponentProps<typeof Direction.DirectionProvider> & {
  direction?: React.ComponentProps<typeof Direction.DirectionProvider>["dir"]
}`
- Props signature: `{
  dir,
  direction,
  children,
}: React.ComponentProps<typeof Direction.DirectionProvider> & {
  direction?: React.ComponentProps<typeof Direction.DirectionProvider>["dir"]
}`

