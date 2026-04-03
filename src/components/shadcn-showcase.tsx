import { useMemo, useState } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  XAxis,
} from 'recharts'
import { toast } from 'sonner'
import {
  Bell,
  BookOpen,
  CalendarDays,
  Check,
  ChevronsUpDown,
  CreditCard,
  GalleryVerticalEnd,
  Home,
  Inbox,
  LifeBuoy,
  Mail,
  MessageSquare,
  Minus,
  MoonStar,
  PanelLeft,
  Plus,
  Search,
  Send,
  Settings,
  Sparkles,
  Star,
  Sun,
  User,
  Users,
} from 'lucide-react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Alert,
  AlertAction,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'
import { AspectRatio } from '@/components/ui/aspect-ratio'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from '@/components/ui/breadcrumb'
import {
  ButtonGroup,
  ButtonGroupSeparator,
  ButtonGroupText,
} from '@/components/ui/button-group'
import { Button } from '@/components/ui/button'
import { Calendar } from '@/components/ui/calendar'
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel'
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart'
import { Checkbox } from '@/components/ui/checkbox'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from '@/components/ui/collapsible'
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '@/components/ui/combobox'
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
  CommandShortcut,
} from '@/components/ui/command'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuTrigger,
} from '@/components/ui/context-menu'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { DirectionProvider } from '@/components/ui/direction'
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from '@/components/ui/drawer'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from '@/components/ui/empty'
import {
  Field,
  FieldContent,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from '@/components/ui/field'
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from '@/components/ui/hover-card'
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
  InputGroupText,
} from '@/components/ui/input-group'
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSeparator,
  InputOTPSlot,
} from '@/components/ui/input-otp'
import { Input } from '@/components/ui/input'
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from '@/components/ui/item'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import { Label } from '@/components/ui/label'
import {
  Menubar,
  MenubarCheckboxItem,
  MenubarContent,
  MenubarItem,
  MenubarMenu,
  MenubarSeparator,
  MenubarShortcut,
  MenubarTrigger,
} from '@/components/ui/menubar'
import {
  NativeSelect,
  NativeSelectOption,
} from '@/components/ui/native-select'
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu'
import {
  Pagination,
  PaginationContent,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from '@/components/ui/pagination'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { Progress } from '@/components/ui/progress'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import {
  ResizableHandle,
  ResizablePanel,
  ResizablePanelGroup,
} from '@/components/ui/resizable'
import { ScrollArea, ScrollBar } from '@/components/ui/scroll-area'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarRail,
  SidebarSeparator,
  SidebarTrigger,
} from '@/components/ui/sidebar'
import { Skeleton } from '@/components/ui/skeleton'
import { Slider } from '@/components/ui/slider'
import { Toaster } from '@/components/ui/sonner'
import { Spinner } from '@/components/ui/spinner'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group'
import { Toggle } from '@/components/ui/toggle'
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from '@/components/ui/tooltip'

const metrics = [
  { label: 'Components', value: '46+' },
  { label: 'Stories', value: '1 catalog' },
  { label: 'Theme', value: 'light / dark' },
]

const chartData = [
  { month: 'Jan', usage: 42, builds: 18 },
  { month: 'Feb', usage: 58, builds: 24 },
  { month: 'Mar', usage: 73, builds: 31 },
  { month: 'Apr', usage: 67, builds: 27 },
  { month: 'May', usage: 88, builds: 38 },
]

const chartConfig = {
  usage: {
    label: 'Usage',
    color: 'var(--chart-1)',
  },
  builds: {
    label: 'Builds',
    color: 'var(--chart-3)',
  },
} satisfies ChartConfig

const people = [
  'Alex Morgan',
  'Dana Park',
  'Jordan Lee',
  'Priya Singh',
  'Sam Rivera',
]

const sidebarItems = [
  { label: 'Overview', icon: Home },
  { label: 'Inbox', icon: Inbox },
  { label: 'Messages', icon: MessageSquare },
  { label: 'Settings', icon: Settings },
]

function ShowcaseSection({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: React.ReactNode
}) {
  return (
    <section className="rounded-3xl border bg-card/70 p-6 shadow-sm backdrop-blur">
      <div className="mb-5 space-y-1">
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
        <p className="text-sm text-muted-foreground">{description}</p>
      </div>
      {children}
    </section>
  )
}

export function ShadcnShowcase() {
  const [calendarDate, setCalendarDate] = useState<Date | undefined>(new Date())
  const [progress] = useState(68)
  const [range, setRange] = useState([40])
  const [selectedPlan, setSelectedPlan] = useState('pro')
  const [selectedDirection, setSelectedDirection] = useState<'ltr' | 'rtl'>(
    'ltr'
  )

  const commandItems = useMemo(
    () => [
      { label: 'Open inbox', shortcut: 'G I' },
      { label: 'Create new issue', shortcut: 'C N' },
      { label: 'Invite teammate', shortcut: 'I T' },
    ],
    []
  )

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_hsl(var(--muted))_0%,_transparent_40%),linear-gradient(to_bottom,_transparent,_hsl(var(--background))_35%)]">
      <Toaster richColors />
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-6 py-10">
        <header className="rounded-[2rem] border bg-background/85 p-8 shadow-sm backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl space-y-4">
              <Badge variant="outline" className="rounded-full px-3 py-1">
                Vite + shadcn/ui + Storybook
              </Badge>
              <div className="space-y-3">
                <h1 className="text-4xl font-semibold tracking-tight text-foreground sm:text-5xl">
                  Component gallery wired into the app and Storybook.
                </h1>
                <p className="max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
                  Every installed `shadcn/ui` component is represented in this
                  shared showcase so the app shell and Storybook stay aligned.
                </p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-3">
              {metrics.map((metric) => (
                <Card key={metric.label} className="min-w-36">
                  <CardHeader className="pb-2">
                    <CardDescription>{metric.label}</CardDescription>
                    <CardTitle className="text-2xl">{metric.value}</CardTitle>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </header>

        <div className="grid gap-6 xl:grid-cols-2">
          <ShowcaseSection
            title="Buttons, badges, toggles"
            description="Core action and status primitives."
          >
            <div className="space-y-6">
              <div className="flex flex-wrap gap-3">
                <Button>Primary action</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="destructive">Destructive</Button>
                <Badge>Live</Badge>
                <Badge variant="secondary">Beta</Badge>
                <Badge variant="outline">Token</Badge>
              </div>
              <div className="flex flex-wrap gap-4">
                <ButtonGroup>
                  <Button variant="outline" size="icon-sm">
                    <Minus />
                  </Button>
                  <ButtonGroupText>24</ButtonGroupText>
                  <Button variant="outline" size="icon-sm">
                    <Plus />
                  </Button>
                </ButtonGroup>
                <ButtonGroup>
                  <Button variant="secondary">Month</Button>
                  <ButtonGroupSeparator />
                  <Button variant="secondary">Quarter</Button>
                  <ButtonGroupSeparator />
                  <Button variant="secondary">Year</Button>
                </ButtonGroup>
                <ToggleGroup type="single" defaultValue="overview">
                  <ToggleGroupItem value="overview">Overview</ToggleGroupItem>
                  <ToggleGroupItem value="engagement">Engagement</ToggleGroupItem>
                  <ToggleGroupItem value="team">Team</ToggleGroupItem>
                </ToggleGroup>
                <Toggle aria-label="Toggle starred" defaultPressed>
                  <Star />
                </Toggle>
              </div>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            title="Navigation surfaces"
            description="Menu, breadcrumb, pagination, and inline hierarchy."
          >
            <div className="space-y-6">
              <Breadcrumb>
                <BreadcrumbList>
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">Workspace</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbLink href="#">Library</BreadcrumbLink>
                  </BreadcrumbItem>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <BreadcrumbPage>Storybook</BreadcrumbPage>
                  </BreadcrumbItem>
                </BreadcrumbList>
              </Breadcrumb>
              <NavigationMenu viewport={false}>
                <NavigationMenuList>
                  <NavigationMenuItem>
                    <NavigationMenuTrigger>Products</NavigationMenuTrigger>
                    <NavigationMenuContent>
                      <div className="grid min-w-72 gap-2 p-2">
                        <NavigationMenuLink href="#">
                          <Sparkles />
                          New components
                        </NavigationMenuLink>
                        <NavigationMenuLink href="#">
                          <Users />
                          Team templates
                        </NavigationMenuLink>
                      </div>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                  <NavigationMenuItem>
                    <NavigationMenuLink href="#">
                      Docs
                    </NavigationMenuLink>
                  </NavigationMenuItem>
                  <NavigationMenuIndicator />
                </NavigationMenuList>
              </NavigationMenu>
              <Menubar>
                <MenubarMenu>
                  <MenubarTrigger>File</MenubarTrigger>
                  <MenubarContent>
                    <MenubarItem>
                      New file
                      <MenubarShortcut>⌘N</MenubarShortcut>
                    </MenubarItem>
                    <MenubarCheckboxItem checked>
                      Auto-save
                    </MenubarCheckboxItem>
                    <MenubarSeparator />
                    <MenubarItem>Export</MenubarItem>
                  </MenubarContent>
                </MenubarMenu>
                <MenubarMenu>
                  <MenubarTrigger>View</MenubarTrigger>
                  <MenubarContent>
                    <MenubarItem>Show grid</MenubarItem>
                    <MenubarItem>Inspect layers</MenubarItem>
                  </MenubarContent>
                </MenubarMenu>
              </Menubar>
              <Pagination className="justify-start">
                <PaginationContent>
                  <PaginationItem>
                    <PaginationPrevious href="#" />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#" isActive>
                      1
                    </PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationLink href="#">2</PaginationLink>
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationEllipsis />
                  </PaginationItem>
                  <PaginationItem>
                    <PaginationNext href="#" />
                  </PaginationItem>
                </PaginationContent>
              </Pagination>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            title="Input controls"
            description="Form fields, grouped inputs, and selectors."
          >
            <div className="grid gap-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <FieldContent>
                      <Input id="email" defaultValue="team@acme.dev" />
                      <FieldDescription>
                        Used for release notifications.
                      </FieldDescription>
                    </FieldContent>
                  </Field>
                  <Field data-invalid="true">
                    <FieldLabel htmlFor="api-key">API key</FieldLabel>
                    <FieldContent>
                      <Input
                        id="api-key"
                        aria-invalid="true"
                        defaultValue="sk-demo"
                      />
                      <FieldError>Key must be at least 16 characters.</FieldError>
                    </FieldContent>
                  </Field>
                </FieldGroup>
                <FieldGroup>
                  <Label htmlFor="notes">Notes</Label>
                  <Textarea
                    id="notes"
                    defaultValue="Ship the Storybook catalog before QA handoff."
                  />
                  <Label htmlFor="region">Region</Label>
                  <NativeSelect id="region" defaultValue="us-east">
                    <NativeSelectOption value="us-east">US East</NativeSelectOption>
                    <NativeSelectOption value="eu-west">EU West</NativeSelectOption>
                  </NativeSelect>
                </FieldGroup>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <InputGroup>
                  <InputGroupAddon>
                    <Search className="size-4" />
                  </InputGroupAddon>
                  <InputGroupInput defaultValue="storybook search" />
                  <InputGroupAddon align="inline-end">
                    <InputGroupText>
                      <Kbd>/</Kbd>
                    </InputGroupText>
                    <InputGroupButton size="icon-xs">
                      <ChevronsUpDown />
                    </InputGroupButton>
                  </InputGroupAddon>
                </InputGroup>
                <div className="space-y-2">
                  <Label>One-time passcode</Label>
                  <InputOTP maxLength={6} defaultValue="314159">
                    <InputOTPGroup>
                      <InputOTPSlot index={0} />
                      <InputOTPSlot index={1} />
                      <InputOTPSlot index={2} />
                    </InputOTPGroup>
                    <InputOTPSeparator />
                    <InputOTPGroup>
                      <InputOTPSlot index={3} />
                      <InputOTPSlot index={4} />
                      <InputOTPSlot index={5} />
                    </InputOTPGroup>
                  </InputOTP>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                <div className="space-y-2">
                  <Label>Plan</Label>
                  <Select value={selectedPlan} onValueChange={setSelectedPlan}>
                    <SelectTrigger>
                      <SelectValue placeholder="Choose a plan" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="starter">Starter</SelectItem>
                      <SelectItem value="pro">Pro</SelectItem>
                      <SelectItem value="enterprise">Enterprise</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Assignee</Label>
                  <Combobox items={people} defaultValue={people[0]}>
                    <ComboboxInput placeholder="Find a teammate" showClear />
                    <ComboboxContent>
                      <ComboboxEmpty>No teammate found.</ComboboxEmpty>
                      <ComboboxList>
                        {people.map((person) => (
                          <ComboboxItem key={person} value={person}>
                            {person}
                          </ComboboxItem>
                        ))}
                      </ComboboxList>
                    </ComboboxContent>
                  </Combobox>
                </div>
                <div className="space-y-3 rounded-2xl border p-4">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="marketing">Marketing emails</Label>
                    <Switch id="marketing" defaultChecked />
                  </div>
                  <div className="flex items-center gap-2">
                    <Checkbox id="announcements" defaultChecked />
                    <Label htmlFor="announcements">Release announcements</Label>
                  </div>
                  <RadioGroup defaultValue="daily" className="gap-2">
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="daily" id="daily" />
                      <Label htmlFor="daily">Daily digest</Label>
                    </div>
                    <div className="flex items-center gap-2">
                      <RadioGroupItem value="weekly" id="weekly" />
                      <Label htmlFor="weekly">Weekly digest</Label>
                    </div>
                  </RadioGroup>
                </div>
              </div>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            title="Feedback and content"
            description="Cards, alerts, empty states, items, and loading affordances."
          >
            <div className="grid gap-4 lg:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardDescription>Release checklist</CardDescription>
                  <CardTitle>Storybook integration</CardTitle>
                  <CardAction>
                    <Badge variant="secondary">In progress</Badge>
                  </CardAction>
                </CardHeader>
                <CardContent className="space-y-3 text-sm text-muted-foreground">
                  <p>Document shared examples once all stories pass build checks.</p>
                  <Progress value={progress} />
                </CardContent>
                <CardFooter className="justify-between">
                  <div className="flex items-center gap-2">
                    <Avatar className="size-8">
                      <AvatarImage src="https://i.pravatar.cc/80?img=12" />
                      <AvatarFallback>GP</AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-muted-foreground">
                      Last updated 5m ago
                    </span>
                  </div>
                  <Button size="sm">Open task</Button>
                </CardFooter>
              </Card>
              <div className="space-y-4">
                <Alert>
                  <Bell />
                  <AlertTitle>Release queued</AlertTitle>
                  <AlertDescription>
                    The design system build is ready for QA review.
                  </AlertDescription>
                  <AlertAction>Review</AlertAction>
                </Alert>
                <ItemGroup>
                  <Item variant="outline">
                    <ItemMedia variant="icon">
                      <Mail className="size-4" />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Inbox triage</ItemTitle>
                      <ItemDescription>
                        12 unread component review notes need responses.
                      </ItemDescription>
                    </ItemContent>
                    <ItemActions>
                      <Badge variant="outline">12</Badge>
                    </ItemActions>
                  </Item>
                  <Item variant="muted">
                    <ItemMedia variant="icon">
                      <CreditCard className="size-4" />
                    </ItemMedia>
                    <ItemContent>
                      <ItemTitle>Billing workspace</ItemTitle>
                      <ItemDescription>
                        Enterprise renewal happens in 9 days.
                      </ItemDescription>
                    </ItemContent>
                  </Item>
                </ItemGroup>
              </div>
              <Empty className="border border-dashed bg-muted/20">
                <EmptyHeader>
                  <EmptyMedia variant="icon">
                    <BookOpen className="size-4" />
                  </EmptyMedia>
                  <EmptyTitle>No docs linked yet</EmptyTitle>
                  <EmptyDescription>
                    Attach usage notes or migration guides to this component.
                  </EmptyDescription>
                </EmptyHeader>
                <EmptyContent>
                  <Button variant="outline">Attach guide</Button>
                </EmptyContent>
              </Empty>
              <div className="grid gap-3 rounded-2xl border p-4">
                <div className="space-y-2">
                  <Skeleton className="h-5 w-32" />
                  <Skeleton className="h-20 w-full rounded-xl" />
                </div>
                <div className="flex items-center gap-3 text-sm text-muted-foreground">
                  <Spinner />
                  Syncing design tokens
                </div>
              </div>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            title="Disclosure and overlay patterns"
            description="Collapsible content, menus, dialogs, drawers, and sheets."
          >
            <div className="flex flex-wrap gap-3">
              <Accordion type="single" collapsible className="w-80 rounded-2xl border px-4">
                <AccordionItem value="catalog">
                  <AccordionTrigger>Why keep one shared showcase?</AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground">
                    The app view and Storybook story render the same component tree,
                    so updates stay synchronized.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>

              <Collapsible className="w-80 rounded-2xl border p-4">
                <div className="mb-2 flex items-center justify-between">
                  <div>
                    <p className="font-medium">Release notes</p>
                    <p className="text-sm text-muted-foreground">
                      Expand for deployment steps.
                    </p>
                  </div>
                  <CollapsibleTrigger asChild>
                    <Button variant="outline" size="sm">
                      Toggle
                    </Button>
                  </CollapsibleTrigger>
                </div>
                <CollapsibleContent className="text-sm text-muted-foreground">
                  Run visual tests, publish Storybook, and update the changelog.
                </CollapsibleContent>
              </Collapsible>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline">Dropdown menu</Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                  <DropdownMenuLabel>Preferences</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuCheckboxItem checked>
                    Enable autosave
                  </DropdownMenuCheckboxItem>
                  <DropdownMenuItem>Export snapshot</DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Popover>
                <PopoverTrigger asChild>
                  <Button variant="outline">Popover</Button>
                </PopoverTrigger>
                <PopoverContent className="space-y-2">
                  <p className="font-medium">Quick note</p>
                  <Textarea defaultValue="Review icon alignment in the sidebar." />
                </PopoverContent>
              </Popover>

              <HoverCard>
                <HoverCardTrigger asChild>
                  <Button variant="outline">Hover card</Button>
                </HoverCardTrigger>
                <HoverCardContent className="space-y-1">
                  <p className="font-medium">Morgan Shaw</p>
                  <p className="text-sm text-muted-foreground">
                    Maintains the design system release flow.
                  </p>
                </HoverCardContent>
              </HoverCard>

              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="secondary">Tooltip</Button>
                </TooltipTrigger>
                <TooltipContent>
                  Open command palette
                  <Kbd>⌘K</Kbd>
                </TooltipContent>
              </Tooltip>

              <ContextMenu>
                <ContextMenuTrigger className="flex h-24 w-48 items-center justify-center rounded-2xl border border-dashed text-sm text-muted-foreground">
                  Right click here
                </ContextMenuTrigger>
                <ContextMenuContent>
                  <ContextMenuItem>Duplicate block</ContextMenuItem>
                  <ContextMenuItem>Rename</ContextMenuItem>
                </ContextMenuContent>
              </ContextMenu>

              <Dialog>
                <DialogTrigger asChild>
                  <Button>Dialog</Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Share component preview</DialogTitle>
                    <DialogDescription>
                      Send a link to the latest Storybook build.
                    </DialogDescription>
                  </DialogHeader>
                  <Input defaultValue="https://storybook.acme.dev" />
                  <DialogFooter>
                    <Button variant="outline">Cancel</Button>
                    <Button>Share</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline">Sheet</Button>
                </SheetTrigger>
                <SheetContent>
                  <SheetHeader>
                    <SheetTitle>Component details</SheetTitle>
                    <SheetDescription>
                      Inspect properties and linked documentation.
                    </SheetDescription>
                  </SheetHeader>
                  <div className="py-4">
                    <Textarea defaultValue="This surface is mounted from a portal." />
                  </div>
                  <SheetFooter>
                    <Button>Save</Button>
                  </SheetFooter>
                </SheetContent>
              </Sheet>

              <Drawer>
                <DrawerTrigger asChild>
                  <Button variant="outline">Drawer</Button>
                </DrawerTrigger>
                <DrawerContent>
                  <DrawerHeader>
                    <DrawerTitle>Mobile handoff</DrawerTitle>
                    <DrawerDescription>
                      Drawers are useful for narrow viewports and bottom sheets.
                    </DrawerDescription>
                  </DrawerHeader>
                  <DrawerFooter>
                    <Button>Continue</Button>
                  </DrawerFooter>
                </DrawerContent>
              </Drawer>

              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="destructive">Alert dialog</Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Delete deployment token?</AlertDialogTitle>
                    <AlertDialogDescription>
                      This action cannot be undone.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction>Delete</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            title="Data display"
            description="Tabs, table, charts, calendar, and rich layout primitives."
          >
            <div className="grid gap-6">
              <Tabs defaultValue="table" className="w-full">
                <TabsList>
                  <TabsTrigger value="table">Table</TabsTrigger>
                  <TabsTrigger value="chart">Chart</TabsTrigger>
                  <TabsTrigger value="calendar">Calendar</TabsTrigger>
                </TabsList>
                <TabsContent value="table" className="mt-4">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Component</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Owner</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      <TableRow>
                        <TableCell>Button</TableCell>
                        <TableCell>Stable</TableCell>
                        <TableCell>Design systems</TableCell>
                      </TableRow>
                      <TableRow>
                        <TableCell>Sidebar</TableCell>
                        <TableCell>Preview</TableCell>
                        <TableCell>App shell</TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </TabsContent>
                <TabsContent value="chart" className="mt-4">
                  <div className="grid gap-4 lg:grid-cols-2">
                    <ChartContainer config={chartConfig} className="min-h-64">
                      <AreaChart data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} />
                        <ChartTooltip content={<ChartTooltipContent />} />
                        <Area
                          dataKey="usage"
                          type="monotone"
                          fill="var(--color-usage)"
                          fillOpacity={0.25}
                          stroke="var(--color-usage)"
                        />
                      </AreaChart>
                    </ChartContainer>
                    <ChartContainer config={chartConfig} className="min-h-64">
                      <BarChart data={chartData}>
                        <CartesianGrid vertical={false} />
                        <XAxis dataKey="month" tickLine={false} axisLine={false} />
                        <ChartLegend content={<ChartLegendContent />} />
                        <Bar dataKey="builds" fill="var(--color-builds)" radius={8} />
                      </BarChart>
                    </ChartContainer>
                  </div>
                </TabsContent>
                <TabsContent value="calendar" className="mt-4">
                  <Calendar
                    mode="single"
                    selected={calendarDate}
                    onSelect={setCalendarDate}
                    className="rounded-2xl border"
                  />
                </TabsContent>
              </Tabs>
              <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
                <div className="space-y-4">
                  <Carousel className="mx-12">
                    <CarouselContent>
                      {['Foundations', 'Patterns', 'Release'].map((slide) => (
                        <CarouselItem key={slide}>
                          <Card className="min-h-44">
                            <CardHeader>
                              <CardDescription>Carousel item</CardDescription>
                              <CardTitle>{slide}</CardTitle>
                            </CardHeader>
                            <CardContent className="text-sm text-muted-foreground">
                              Each slide can host a full card or a media block.
                            </CardContent>
                          </Card>
                        </CarouselItem>
                      ))}
                    </CarouselContent>
                    <CarouselPrevious />
                    <CarouselNext />
                  </Carousel>
                  <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-2xl border bg-muted">
                    <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,_hsl(var(--muted))_0%,_hsl(var(--accent))_100%)] text-sm font-medium">
                      Aspect ratio media placeholder
                    </div>
                  </AspectRatio>
                </div>
                <div className="space-y-4">
                  <ScrollArea className="h-64 rounded-2xl border p-4">
                    <div className="space-y-4">
                      {Array.from({ length: 10 }).map((_, index) => (
                        <div key={index} className="rounded-xl border p-3">
                          <p className="font-medium">Scrollable panel {index + 1}</p>
                          <p className="text-sm text-muted-foreground">
                            Useful for long token lists or activity feeds.
                          </p>
                        </div>
                      ))}
                    </div>
                    <ScrollBar />
                  </ScrollArea>
                  <ResizablePanelGroup
                    orientation="horizontal"
                    className="min-h-48 rounded-2xl border"
                  >
                    <ResizablePanel defaultSize={55}>
                      <div className="flex h-full items-center justify-center bg-muted/30 text-sm">
                        Primary pane
                      </div>
                    </ResizablePanel>
                    <ResizableHandle withHandle />
                    <ResizablePanel defaultSize={45}>
                      <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                        Secondary pane
                      </div>
                    </ResizablePanel>
                  </ResizablePanelGroup>
                </div>
              </div>
            </div>
          </ShowcaseSection>

          <ShowcaseSection
            title="Utilities and composition"
            description="Sidebar, command menu, RTL direction, slider, and quick helpers."
          >
            <div className="grid gap-6 xl:grid-cols-[1.4fr_1fr]">
              <div className="overflow-hidden rounded-3xl border">
                <SidebarProvider defaultOpen>
                  <div className="flex min-h-[28rem] w-full bg-muted/20">
                    <Sidebar collapsible="icon">
                      <SidebarHeader className="border-b">
                        <SidebarMenu>
                          <SidebarMenuItem>
                            <SidebarMenuButton>
                              <GalleryVerticalEnd />
                              Catalog
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        </SidebarMenu>
                      </SidebarHeader>
                      <SidebarContent>
                        <SidebarGroup>
                          <SidebarGroupLabel>Workspace</SidebarGroupLabel>
                          <SidebarGroupContent>
                            <SidebarMenu>
                              {sidebarItems.map((item) => (
                                <SidebarMenuItem key={item.label}>
                                  <SidebarMenuButton isActive={item.label === 'Overview'}>
                                    <item.icon />
                                    {item.label}
                                  </SidebarMenuButton>
                                </SidebarMenuItem>
                              ))}
                            </SidebarMenu>
                          </SidebarGroupContent>
                        </SidebarGroup>
                      </SidebarContent>
                      <SidebarSeparator />
                      <SidebarFooter>
                        <SidebarMenu>
                          <SidebarMenuItem>
                            <SidebarMenuButton>
                              <LifeBuoy />
                              Support
                            </SidebarMenuButton>
                          </SidebarMenuItem>
                        </SidebarMenu>
                      </SidebarFooter>
                      <SidebarRail />
                    </Sidebar>
                    <SidebarInset className="bg-background">
                      <div className="flex items-center gap-2 border-b px-4 py-3">
                        <SidebarTrigger>
                          <PanelLeft />
                        </SidebarTrigger>
                        <span className="text-sm text-muted-foreground">
                          Cmd/Ctrl + B toggles the sidebar
                        </span>
                      </div>
                      <div className="grid gap-4 p-4">
                        <Command className="rounded-2xl border">
                          <CommandInput placeholder="Search actions..." />
                          <CommandList>
                            <CommandEmpty>No commands found.</CommandEmpty>
                            <CommandGroup heading="Navigation">
                              {commandItems.map((item) => (
                                <CommandItem key={item.label}>
                                  {item.label}
                                  <CommandShortcut>{item.shortcut}</CommandShortcut>
                                </CommandItem>
                              ))}
                            </CommandGroup>
                            <CommandSeparator />
                            <CommandGroup heading="Quick links">
                              <CommandItem>Open Storybook</CommandItem>
                              <CommandItem>Publish changelog</CommandItem>
                            </CommandGroup>
                          </CommandList>
                        </Command>
                        <div className="grid gap-4 sm:grid-cols-2">
                          <div className="space-y-3 rounded-2xl border p-4">
                            <div className="flex items-center justify-between">
                              <Label>Density</Label>
                              <span className="text-sm text-muted-foreground">
                                {range[0]}%
                              </span>
                            </div>
                            <Slider value={range} onValueChange={setRange} max={100} />
                          </div>
                          <div className="space-y-3 rounded-2xl border p-4">
                            <Label>Keyboard shortcuts</Label>
                            <KbdGroup>
                              <Kbd>⌘</Kbd>
                              <Kbd>K</Kbd>
                              <Kbd>⇧</Kbd>
                              <Kbd>P</Kbd>
                            </KbdGroup>
                          </div>
                        </div>
                      </div>
                    </SidebarInset>
                  </div>
                </SidebarProvider>
              </div>
              <div className="grid gap-4">
                <Card>
                  <CardHeader>
                    <CardDescription>Direction provider</CardDescription>
                    <CardTitle>RTL/LTR preview</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <ToggleGroup
                      type="single"
                      value={selectedDirection}
                      onValueChange={(value) => {
                        if (value === 'ltr' || value === 'rtl') {
                          setSelectedDirection(value)
                        }
                      }}
                    >
                      <ToggleGroupItem value="ltr">LTR</ToggleGroupItem>
                      <ToggleGroupItem value="rtl">RTL</ToggleGroupItem>
                    </ToggleGroup>
                    <DirectionProvider dir={selectedDirection}>
                      <div
                        dir={selectedDirection}
                        className="rounded-2xl border p-4 text-sm"
                      >
                        <Breadcrumb>
                          <BreadcrumbList>
                            <BreadcrumbItem>
                              <BreadcrumbLink href="#">Home</BreadcrumbLink>
                            </BreadcrumbItem>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                              <BreadcrumbPage>Settings</BreadcrumbPage>
                            </BreadcrumbItem>
                          </BreadcrumbList>
                        </Breadcrumb>
                      </div>
                    </DirectionProvider>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardDescription>Toast notifications</CardDescription>
                    <CardTitle>Sonner</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Button
                      onClick={() =>
                        toast.success('Storybook build ready', {
                          description: 'Published from the local Vite project.',
                        })
                      }
                    >
                      Trigger toast
                    </Button>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardDescription>Theme accents</CardDescription>
                    <CardTitle>Quick status</CardTitle>
                  </CardHeader>
                  <CardContent className="flex flex-wrap gap-2">
                    <Button variant="outline" size="sm">
                      <Sun />
                      Light
                    </Button>
                    <Button variant="outline" size="sm">
                      <MoonStar />
                      Dark
                    </Button>
                    <Button variant="outline" size="sm">
                      <Send />
                      Publish
                    </Button>
                    <Button variant="outline" size="sm">
                      <User />
                      Profile
                    </Button>
                    <Button variant="outline" size="sm">
                      <CalendarDays />
                      Schedule
                    </Button>
                    <Button variant="outline" size="sm">
                      <Check />
                      Reviewed
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </div>
          </ShowcaseSection>
        </div>
      </div>
    </div>
  )
}
