/**
 * MDX globals registry — components available inside MDX without `import`.
 * Wired via `<Content components={components} />` in `[...slug].astro`.
 * Add new components here as you build (or install) them.
 */

import { Aside } from "./components/ui/aside";
import Render from "./components/Render.astro";
import { Card } from "./components/ui/card";
import { CardGrid } from "./components/ui/card-grid";
import { PackageManagers } from "./components/ui/package-managers";
import { Step, Steps } from "./components/ui/steps";
import { Tabs, TabItem } from "./components/ui/tabs";
// NetBird upstream MDX components, reimplemented with local UI primitives.
import Button from "./components/netbird/Button.astro";
import Badge from "./components/netbird/Badge.astro";
import CodeGroup from "./components/netbird/CodeGroup.astro";
import Col from "./components/netbird/Col.astro";
import Diagram from "./components/netbird/Diagram.astro";
import Misc from "./components/netbird/Misc.astro";
import Note from "./components/netbird/Note.astro";
import Properties from "./components/netbird/Properties.astro";
import Property from "./components/netbird/Property.astro";
import Row from "./components/netbird/Row.astro";
import Success from "./components/netbird/Success.astro";
import Tiles from "./components/netbird/Tiles.astro";
import Warning from "./components/netbird/Warning.astro";
import YouTube from "./components/netbird/YouTube.astro";

export const components = {
  Aside,
  Badge,
  Button,
  Card,
  CardGrid,
  CodeGroup,
  Col,
  Diagram,
  Guides: Misc,
  HashRedirect: Misc,
  Note,
  PackageManagers,
  PathFlow: Misc,
  Properties,
  Property,
  Render,
  Resources: Misc,
  Row,
  Step,
  StillStuck: Misc,
  Steps,
  Success,
  SupportBanner: Misc,
  TabItem,
  Tabs,
  Tiles,
  TroubleshootingStart: Misc,
  TroubleshootingTiles: Misc,
  Video: Misc,
  Warning,
  YouTube,
};
