import { useState } from 'react'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Area, AreaChart, Bar, BarChart, CartesianGrid, XAxis } from 'recharts'
import { toast } from 'sonner'
import {
  BookOpen,
  ChevronRight,
  CreditCard,
  Home,
  Inbox,
  LifeBuoy,
  Mail,
  MessageSquare,
  PanelLeft,
  Search,
  Settings,
  Sparkles,
  Star,
  User,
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
import { Separator } from '@/components/ui/separator'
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

const meta = {
  title: 'Components',
  parameters: {
    layout: 'padded',
  },
} satisfies Meta

export default meta

type Story = StoryObj<typeof meta>

const people = ['Alex Morgan', 'Dana Park', 'Jordan Lee', 'Priya Singh']
const chartData = [
  { month: 'Jan', usage: 42, builds: 18 },
  { month: 'Feb', usage: 58, builds: 24 },
  { month: 'Mar', usage: 73, builds: 31 },
  { month: 'Apr', usage: 67, builds: 27 },
]
const chartConfig = {
  usage: { label: 'Usage', color: 'var(--chart-1)' },
  builds: { label: 'Builds', color: 'var(--chart-3)' },
} satisfies ChartConfig

export const AccordionStory: Story = {
  name: 'Accordion',
  render: () => (
    <Accordion type="single" collapsible className="w-[28rem] rounded-xl border px-4">
      <AccordionItem value="item-1">
        <AccordionTrigger>What changed?</AccordionTrigger>
        <AccordionContent>
          Storybook now renders this component as its own sidebar item.
        </AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
}

export const AlertDialogStory: Story = {
  name: 'Alert Dialog',
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Open alert dialog</Button>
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
  ),
}

export const AlertStory: Story = {
  name: 'Alert',
  render: () => (
    <Alert className="max-w-xl">
      <Sparkles />
      <AlertTitle>Release queued</AlertTitle>
      <AlertDescription>
        Storybook and the app are now sharing the same shadcn setup.
      </AlertDescription>
      <AlertAction>Review</AlertAction>
    </Alert>
  ),
}

export const AspectRatioStory: Story = {
  name: 'Aspect Ratio',
  render: () => (
    <div className="w-[24rem]">
      <AspectRatio ratio={16 / 9} className="overflow-hidden rounded-2xl border bg-muted">
        <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,_hsl(var(--muted))_0%,_hsl(var(--accent))_100%)] text-sm font-medium">
          16:9 media slot
        </div>
      </AspectRatio>
    </div>
  ),
}

export const AvatarStory: Story = {
  name: 'Avatar',
  render: () => (
    <div className="flex items-center gap-3">
      <Avatar className="size-12">
        <AvatarImage src="https://i.pravatar.cc/80?img=12" />
        <AvatarFallback>GP</AvatarFallback>
      </Avatar>
      <div>
        <p className="font-medium">Galvin Pham</p>
        <p className="text-sm text-muted-foreground">Maintainer</p>
      </div>
    </div>
  ),
}

export const BadgeStory: Story = {
  name: 'Badge',
  render: () => (
    <div className="flex gap-2">
      <Badge>Live</Badge>
      <Badge variant="secondary">Beta</Badge>
      <Badge variant="outline">Token</Badge>
    </div>
  ),
}

export const BreadcrumbStory: Story = {
  name: 'Breadcrumb',
  render: () => (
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
  ),
}

export const ButtonGroupStory: Story = {
  name: 'Button Group',
  render: () => (
    <ButtonGroup>
      <Button variant="outline">Month</Button>
      <ButtonGroupSeparator />
      <ButtonGroupText>Q2</ButtonGroupText>
      <ButtonGroupSeparator />
      <Button variant="outline">Year</Button>
    </ButtonGroup>
  ),
}

export const ButtonStory: Story = {
  name: 'Button',
  render: () => (
    <div className="flex flex-wrap gap-3">
      <Button>Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outline">Outline</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive">Destructive</Button>
    </div>
  ),
}

export const CalendarStory: Story = {
  name: 'Calendar',
  render: function CalendarRender() {
    const [date, setDate] = useState<Date | undefined>(new Date())
    return (
      <Calendar
        mode="single"
        selected={date}
        onSelect={setDate}
        className="rounded-2xl border"
      />
    )
  },
}

export const CardStory: Story = {
  name: 'Card',
  render: () => (
    <Card className="max-w-sm">
      <CardHeader>
        <CardDescription>Release checklist</CardDescription>
        <CardTitle>Storybook integration</CardTitle>
        <CardAction>
          <Badge variant="secondary">In progress</Badge>
        </CardAction>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">
          Every component now has a dedicated Storybook entry.
        </p>
      </CardContent>
      <CardFooter>
        <Button size="sm">Open task</Button>
      </CardFooter>
    </Card>
  ),
}

export const CarouselStory: Story = {
  name: 'Carousel',
  render: () => (
    <div className="w-[32rem] px-12">
      <Carousel>
        <CarouselContent>
          {['Foundations', 'Patterns', 'Release'].map((slide) => (
            <CarouselItem key={slide}>
              <Card>
                <CardHeader>
                  <CardDescription>Carousel item</CardDescription>
                  <CardTitle>{slide}</CardTitle>
                </CardHeader>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>
    </div>
  ),
}

export const ChartStory: Story = {
  name: 'Chart',
  render: () => (
    <div className="grid max-w-4xl gap-4 lg:grid-cols-2">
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
  ),
}

export const CheckboxStory: Story = {
  name: 'Checkbox',
  render: () => (
    <div className="flex items-center gap-2">
      <Checkbox id="announcements" defaultChecked />
      <Label htmlFor="announcements">Release announcements</Label>
    </div>
  ),
}

export const CollapsibleStory: Story = {
  name: 'Collapsible',
  render: () => (
    <Collapsible className="w-[28rem] rounded-2xl border p-4">
      <div className="mb-2 flex items-center justify-between">
        <div>
          <p className="font-medium">Release notes</p>
          <p className="text-sm text-muted-foreground">Expand for steps.</p>
        </div>
        <CollapsibleTrigger asChild>
          <Button variant="outline" size="sm">
            Toggle
          </Button>
        </CollapsibleTrigger>
      </div>
      <CollapsibleContent className="text-sm text-muted-foreground">
        Run tests, publish Storybook, and update the changelog.
      </CollapsibleContent>
    </Collapsible>
  ),
}

export const ComboboxStory: Story = {
  name: 'Combobox',
  render: () => (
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
  ),
}

export const CommandStory: Story = {
  name: 'Command',
  render: () => (
    <div className="w-[28rem] rounded-2xl border">
      <Command>
        <CommandInput placeholder="Search actions..." />
        <CommandList>
          <CommandEmpty>No results.</CommandEmpty>
          <CommandGroup heading="Navigation">
            <CommandItem>
              Open inbox
              <CommandShortcut>G I</CommandShortcut>
            </CommandItem>
            <CommandItem>
              Invite teammate
              <CommandShortcut>I T</CommandShortcut>
            </CommandItem>
          </CommandGroup>
          <CommandSeparator />
          <CommandGroup heading="Quick links">
            <CommandItem>Open Storybook</CommandItem>
          </CommandGroup>
        </CommandList>
      </Command>
    </div>
  ),
}

export const ContextMenuStory: Story = {
  name: 'Context Menu',
  render: () => (
    <ContextMenu>
      <ContextMenuTrigger className="flex h-28 w-56 items-center justify-center rounded-2xl border border-dashed text-sm text-muted-foreground">
        Right click here
      </ContextMenuTrigger>
      <ContextMenuContent>
        <ContextMenuItem>Duplicate block</ContextMenuItem>
        <ContextMenuItem>Rename</ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  ),
}

export const DialogStory: Story = {
  name: 'Dialog',
  render: () => (
    <Dialog>
      <DialogTrigger asChild>
        <Button>Open dialog</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Share component preview</DialogTitle>
          <DialogDescription>Send a link to the latest Storybook build.</DialogDescription>
        </DialogHeader>
        <Input defaultValue="https://storybook.acme.dev" />
        <DialogFooter>
          <Button variant="outline">Cancel</Button>
          <Button>Share</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
}

export const DirectionStory: Story = {
  name: 'Direction',
  render: () => (
    <DirectionProvider dir="rtl">
      <div dir="rtl" className="rounded-2xl border p-4">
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
  ),
}

export const DrawerStory: Story = {
  name: 'Drawer',
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">Open drawer</Button>
      </DrawerTrigger>
      <DrawerContent>
        <DrawerHeader>
          <DrawerTitle>Mobile handoff</DrawerTitle>
          <DrawerDescription>Bottom sheet pattern for narrow viewports.</DrawerDescription>
        </DrawerHeader>
        <DrawerFooter>
          <Button>Continue</Button>
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  ),
}

export const DropdownMenuStory: Story = {
  name: 'Dropdown Menu',
  render: () => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">Open menu</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>Preferences</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuCheckboxItem checked>Enable autosave</DropdownMenuCheckboxItem>
        <DropdownMenuItem>Export snapshot</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
}

export const EmptyStory: Story = {
  name: 'Empty',
  render: () => (
    <Empty className="max-w-md border border-dashed bg-muted/20">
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
  ),
}

export const FieldStory: Story = {
  name: 'Field',
  render: () => (
    <FieldGroup className="max-w-md">
      <Field>
        <FieldLabel htmlFor="email">Email</FieldLabel>
        <FieldContent>
          <Input id="email" defaultValue="team@acme.dev" />
          <FieldDescription>Used for release notifications.</FieldDescription>
        </FieldContent>
      </Field>
      <Field data-invalid="true">
        <FieldLabel htmlFor="api-key">API key</FieldLabel>
        <FieldContent>
          <Input id="api-key" aria-invalid="true" defaultValue="sk-demo" />
          <FieldError>Key must be at least 16 characters.</FieldError>
        </FieldContent>
      </Field>
    </FieldGroup>
  ),
}

export const HoverCardStory: Story = {
  name: 'Hover Card',
  render: () => (
    <HoverCard open>
      <HoverCardTrigger asChild>
        <Button variant="outline">Hover card</Button>
      </HoverCardTrigger>
      <HoverCardContent className="space-y-1">
        <p className="font-medium">Morgan Shaw</p>
        <p className="text-sm text-muted-foreground">Maintains the design system release flow.</p>
      </HoverCardContent>
    </HoverCard>
  ),
}

export const InputGroupStory: Story = {
  name: 'Input Group',
  render: () => (
    <div className="w-[28rem]">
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
            <ChevronRight className="size-4" />
          </InputGroupButton>
        </InputGroupAddon>
      </InputGroup>
    </div>
  ),
}

export const InputOTPStory: Story = {
  name: 'Input OTP',
  render: () => (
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
  ),
}

export const InputStory: Story = {
  name: 'Input',
  render: () => <Input className="max-w-sm" defaultValue="team@acme.dev" />,
}

export const ItemStory: Story = {
  name: 'Item',
  render: () => (
    <ItemGroup className="max-w-xl">
      <Item variant="outline">
        <ItemMedia variant="icon">
          <Mail className="size-4" />
        </ItemMedia>
        <ItemContent>
          <ItemTitle>Inbox triage</ItemTitle>
          <ItemDescription>12 unread component review notes need responses.</ItemDescription>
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
          <ItemDescription>Enterprise renewal happens in 9 days.</ItemDescription>
        </ItemContent>
      </Item>
    </ItemGroup>
  ),
}

export const KbdStory: Story = {
  name: 'Kbd',
  render: () => (
    <KbdGroup>
      <Kbd>⌘</Kbd>
      <Kbd>K</Kbd>
      <Kbd>⇧</Kbd>
      <Kbd>P</Kbd>
    </KbdGroup>
  ),
}

export const LabelStory: Story = {
  name: 'Label',
  render: () => <Label htmlFor="storybook-label">Project name</Label>,
}

export const MenubarStory: Story = {
  name: 'Menubar',
  render: () => (
    <Menubar>
      <MenubarMenu>
        <MenubarTrigger>File</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>
            New file
            <MenubarShortcut>⌘N</MenubarShortcut>
          </MenubarItem>
          <MenubarCheckboxItem checked>Auto-save</MenubarCheckboxItem>
          <MenubarSeparator />
          <MenubarItem>Export</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
      <MenubarMenu>
        <MenubarTrigger>View</MenubarTrigger>
        <MenubarContent>
          <MenubarItem>Show grid</MenubarItem>
        </MenubarContent>
      </MenubarMenu>
    </Menubar>
  ),
}

export const NativeSelectStory: Story = {
  name: 'Native Select',
  render: () => (
    <NativeSelect defaultValue="us-east">
      <NativeSelectOption value="us-east">US East</NativeSelectOption>
      <NativeSelectOption value="eu-west">EU West</NativeSelectOption>
    </NativeSelect>
  ),
}

export const NavigationMenuStory: Story = {
  name: 'Navigation Menu',
  render: () => (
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
                <User />
                Team templates
              </NavigationMenuLink>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <NavigationMenuLink href="#">Docs</NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuIndicator />
      </NavigationMenuList>
    </NavigationMenu>
  ),
}

export const PaginationStory: Story = {
  name: 'Pagination',
  render: () => (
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
  ),
}

export const PopoverStory: Story = {
  name: 'Popover',
  render: () => (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Open popover</Button>
      </PopoverTrigger>
      <PopoverContent className="space-y-2">
        <p className="font-medium">Quick note</p>
        <Textarea defaultValue="Review icon alignment in the sidebar." />
      </PopoverContent>
    </Popover>
  ),
}

export const ProgressStory: Story = {
  name: 'Progress',
  render: () => <Progress className="max-w-sm" value={68} />,
}

export const RadioGroupStory: Story = {
  name: 'Radio Group',
  render: () => (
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
  ),
}

export const ResizableStory: Story = {
  name: 'Resizable',
  render: () => (
    <div className="w-[32rem]">
      <ResizablePanelGroup orientation="horizontal" className="min-h-48 rounded-2xl border">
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
  ),
}

export const ScrollAreaStory: Story = {
  name: 'Scroll Area',
  render: () => (
    <ScrollArea className="h-64 w-[24rem] rounded-2xl border p-4">
      <div className="space-y-4">
        {Array.from({ length: 10 }).map((_, index) => (
          <div key={index} className="rounded-xl border p-3">
            <p className="font-medium">Scrollable panel {index + 1}</p>
            <p className="text-sm text-muted-foreground">Useful for activity feeds.</p>
          </div>
        ))}
      </div>
      <ScrollBar />
    </ScrollArea>
  ),
}

export const SelectStory: Story = {
  name: 'Select',
  render: () => (
    <Select defaultValue="pro">
      <SelectTrigger className="w-48">
        <SelectValue placeholder="Choose a plan" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="starter">Starter</SelectItem>
        <SelectItem value="pro">Pro</SelectItem>
        <SelectItem value="enterprise">Enterprise</SelectItem>
      </SelectContent>
    </Select>
  ),
}

export const SeparatorStory: Story = {
  name: 'Separator',
  render: () => (
    <div className="w-80">
      <div className="space-y-3">
        <p className="text-sm">Top content</p>
        <Separator />
        <p className="text-sm text-muted-foreground">Bottom content</p>
      </div>
    </div>
  ),
}

export const SheetStory: Story = {
  name: 'Sheet',
  render: () => (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Component details</SheetTitle>
          <SheetDescription>Inspect properties and linked documentation.</SheetDescription>
        </SheetHeader>
        <div className="py-4">
          <Textarea defaultValue="This surface is mounted from a portal." />
        </div>
        <SheetFooter>
          <Button>Save</Button>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  ),
}

export const SidebarStory: Story = {
  name: 'Sidebar',
  render: () => (
    <div className="w-full max-w-5xl overflow-hidden rounded-3xl border">
      <SidebarProvider defaultOpen>
        <div className="flex min-h-[28rem] w-full bg-muted/20">
          <Sidebar collapsible="icon">
            <SidebarHeader className="border-b">
              <SidebarMenu>
                <SidebarMenuItem>
                  <SidebarMenuButton>
                    <Sparkles />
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
                    <SidebarMenuItem>
                      <SidebarMenuButton isActive>
                        <Home />
                        Overview
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <Inbox />
                        Inbox
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <MessageSquare />
                        Messages
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton>
                        <Settings />
                        Settings
                      </SidebarMenuButton>
                    </SidebarMenuItem>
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
            <div className="p-4 text-sm text-muted-foreground">Sidebar content area</div>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  ),
}

export const SkeletonStory: Story = {
  name: 'Skeleton',
  render: () => (
    <div className="space-y-2">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-20 w-80 rounded-xl" />
    </div>
  ),
}

export const SliderStory: Story = {
  name: 'Slider',
  render: function SliderRender() {
    const [value, setValue] = useState([40])
    return (
      <div className="w-80 space-y-3">
        <div className="text-sm text-muted-foreground">{value[0]}%</div>
        <Slider value={value} onValueChange={setValue} max={100} />
      </div>
    )
  },
}

export const SonnerStory: Story = {
  name: 'Sonner',
  render: () => (
    <div className="space-y-3">
      <Toaster richColors />
      <Button
        onClick={() =>
          toast.success('Storybook build ready', {
            description: 'Published from the local Vite project.',
          })
        }
      >
        Trigger toast
      </Button>
    </div>
  ),
}

export const SpinnerStory: Story = {
  name: 'Spinner',
  render: () => (
    <div className="flex items-center gap-3 text-sm text-muted-foreground">
      <Spinner />
      Syncing design tokens
    </div>
  ),
}

export const SwitchStory: Story = {
  name: 'Switch',
  render: () => (
    <div className="flex items-center gap-3">
      <Switch id="notifications" defaultChecked />
      <Label htmlFor="notifications">Notifications</Label>
    </div>
  ),
}

export const TableStory: Story = {
  name: 'Table',
  render: () => (
    <div className="w-[32rem] rounded-2xl border">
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
    </div>
  ),
}

export const TabsStory: Story = {
  name: 'Tabs',
  render: () => (
    <Tabs defaultValue="overview" className="w-[28rem]">
      <TabsList>
        <TabsTrigger value="overview">Overview</TabsTrigger>
        <TabsTrigger value="activity">Activity</TabsTrigger>
      </TabsList>
      <TabsContent value="overview" className="mt-4 text-sm text-muted-foreground">
        Overview content
      </TabsContent>
      <TabsContent value="activity" className="mt-4 text-sm text-muted-foreground">
        Activity content
      </TabsContent>
    </Tabs>
  ),
}

export const TextareaStory: Story = {
  name: 'Textarea',
  render: () => (
    <Textarea
      className="max-w-md"
      defaultValue="Ship the Storybook catalog before QA handoff."
    />
  ),
}

export const ToggleGroupStory: Story = {
  name: 'Toggle Group',
  render: () => (
    <ToggleGroup type="single" defaultValue="overview">
      <ToggleGroupItem value="overview">Overview</ToggleGroupItem>
      <ToggleGroupItem value="engagement">Engagement</ToggleGroupItem>
      <ToggleGroupItem value="team">Team</ToggleGroupItem>
    </ToggleGroup>
  ),
}

export const ToggleStory: Story = {
  name: 'Toggle',
  render: () => (
    <Toggle defaultPressed aria-label="Toggle starred">
      <Star />
    </Toggle>
  ),
}

export const TooltipStory: Story = {
  name: 'Tooltip',
  render: () => (
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button variant="secondary">Tooltip</Button>
      </TooltipTrigger>
      <TooltipContent>
        Open command palette
        <Kbd>⌘K</Kbd>
      </TooltipContent>
    </Tooltip>
  ),
}
