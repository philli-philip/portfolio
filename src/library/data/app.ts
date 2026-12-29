import {
  ArrowLeftRight,
  BarChart3,
  Building2,
  FileText,
  Home,
  LifeBuoy,
  type LucideIcon,
  Megaphone,
  Package,
  Receipt,
  Settings,
  ShoppingCart,
  Truck,
  Undo2,
  Users,
} from "lucide-react";
import type { ContentVersion } from "./defineDataSet";

type Entry = { title: string; icon: LucideIcon };

/** The app around the templates, which stays the same on all its pages. */
export type App = {
  name: string;
  /** Sub-items are only shown while one of them, or the entry itself, is open. */
  navigation: (Entry & { subItems?: string[] })[];
  /** At the bottom, for everything that is not part of the daily work. */
  secondary: Entry[];
  /** The person who is signed in. */
  account: string;
};

export const app: Record<ContentVersion, App> = {
  normal: {
    name: "Northwind",
    navigation: [
      { title: "Home", icon: Home },
      { title: "Customers", icon: Building2 },
      { title: "Orders", icon: ShoppingCart },
      { title: "Invoices", icon: Receipt },
      {
        title: "Transactions",
        icon: ArrowLeftRight,
        subItems: ["Transaction search"],
      },
      { title: "Products", icon: Package },
      { title: "Reports", icon: BarChart3 },
    ],
    secondary: [{ title: "Settings", icon: Settings }],
    account: "Jonas Weber",
  },
  max: {
    name: "Northwind International Trading and Operations",
    navigation: [
      { title: "Home", icon: Home },
      { title: "Customers", icon: Building2 },
      { title: "Contacts and responsibilities", icon: Users },
      { title: "Orders and framework agreements", icon: ShoppingCart },
      { title: "Invoices", icon: Receipt },
      {
        title: "Transactions",
        icon: ArrowLeftRight,
        subItems: ["Transaction search"],
      },
      { title: "Returns", icon: Undo2 },
      { title: "Products", icon: Package },
      { title: "Deliveries and customs clearance", icon: Truck },
      { title: "Contracts", icon: FileText },
      { title: "Campaigns", icon: Megaphone },
      { title: "Reports", icon: BarChart3 },
    ],
    secondary: [
      { title: "Help and support", icon: LifeBuoy },
      { title: "Settings", icon: Settings },
    ],
    account: "Dr. Maximiliane von Hohenberg-Schwarzenfeld",
  },
};
