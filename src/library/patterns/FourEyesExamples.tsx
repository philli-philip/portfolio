import type { ReactNode } from "react";
import ActionBar from "../blocks/ActionBar";
import ApprovalList from "../blocks/ApprovalList";
import BackLink from "../blocks/BackLink";
import Briefing from "../blocks/Briefing";
import { button } from "../blocks/button";
import ChangeList from "../blocks/ChangeList";
import FieldList from "../blocks/FieldList";
import FieldSections from "../blocks/FieldSections";
import FilterBar from "../blocks/FilterBar";
import FormFields from "../blocks/FormFields";
import ItemList from "../blocks/ItemList";
import LinkList from "../blocks/LinkList";
import ListSection from "../blocks/ListSection";
import Notice from "../blocks/Notice";
import ObjectHeader from "../blocks/ObjectHeader";
import PageHeader from "../blocks/PageHeader";
import Tabs from "../blocks/Tabs";
import { approvals } from "../data/approvals";
import type {
  ContentVersion,
  ListSection as ListSectionData,
} from "../data/defineDataSet";
import { start } from "../data/start";
import DialogLayout from "../layouts/DialogLayout";
import DrawerLayout from "../layouts/DrawerLayout";
import OverviewLayout from "../layouts/OverviewLayout";
import PageLayout from "../layouts/PageLayout";
import StartLayout from "../layouts/StartLayout";
import AppPage from "../templates/AppPage";
import ListBehind from "../templates/ListBehind";
import StartOperations from "../templates/StartOperations";
import StartPage from "../templates/StartPage";

type Props = { version: ContentVersion };

/** `process/drawer`: the change is sent instead of saved. */
export function SendRequest({ version }: Props) {
  const {
    requesterApp,
    customerPage,
    otherCustomers,
    changes,
    approvers,
    reason,
  } = approvals(version);
  const heading = "Edit contract";

  return (
    <DrawerLayout
      behind={
        <ListBehind
          app={requesterApp}
          title={customerPage.listTitle}
          selected={customerPage.header.title}
          siblings={otherCustomers}
        />
      }
      label={heading}
      header={
        <PageHeader heading={heading} object={customerPage.header.title} />
      }
      contentLabel="Form"
      content={
        <div className="flex flex-col gap-5 py-4">
          <Notice title="Needs 1 approval">
            <p>{approvers} Until then, the current contract stays valid.</p>
          </Notice>
          <FormFields
            fields={[
              ...changes.map(({ after }) => after),
              {
                key: "reason",
                label: "Reason for the change",
                type: "longText",
                value: reason,
              },
            ]}
          />
        </div>
      }
      actions={<ActionBar actions={["Send for approval", "Cancel"]} />}
    />
  );
}

/** `details/page`: the current values stay, with the pending change above them. */
export function PendingChange({ version }: Props) {
  const { requesterApp, customerPage, changes, approvers, sent } =
    approvals(version);

  return (
    <AppPage app={requesterApp} current={customerPage.listTitle}>
      <PageLayout
        navigation={<BackLink label={customerPage.listTitle} />}
        header={<ObjectHeader {...customerPage.header} isPage />}
        actions={<ActionBar actions={customerPage.actions} />}
        content={
          <div className="flex flex-col gap-6">
            <Notice title="Contract change waiting for approval">
              <p>
                Sent by you on {sent}. {approvers}
              </p>
              <ChangeList changes={changes} />
              <button
                type="button"
                className={`${button} border border-tpl-border bg-tpl-surface`}
              >
                Withdraw request
              </button>
            </Notice>
            <FieldSections sections={customerPage.sections} />
          </div>
        }
      />
    </AppPage>
  );
}

/** `overview/tabs`: the requests of all areas, starting with those that wait for this person. */
export function AllRequests({ version }: Props) {
  const { approverApp, tabs, ownList } = approvals(version);

  return (
    <AppPage app={approverApp} current="Approvals">
      <OverviewLayout
        header={
          <PageHeader
            heading="Approvals"
            description="Requests from all areas"
            isPage
          />
        }
        tabs={<Tabs tabs={tabs} />}
        filters={
          <FilterBar filters={["Area", "Requested by"]} sort={ownList.sort} />
        }
        content={
          <ItemList
            columns={ownList.columns}
            items={ownList.items}
            sort={ownList.sort}
            isDescending
            selectable={false}
          />
        }
      />
    </AppPage>
  );
}

/** `overview/tabs`: one kind of request, so the columns can be about payments. */
export function PaymentRequests({ version }: Props) {
  const { approverApp, paymentTabs, paymentList } = approvals(version);

  return (
    <AppPage app={approverApp} current={paymentList.title}>
      <OverviewLayout
        header={
          <PageHeader
            heading={paymentList.title}
            description="Only payments and refunds. All other requests are under Approvals."
            isPage
          />
        }
        tabs={<Tabs tabs={paymentTabs} />}
        content={
          <ItemList
            columns={paymentList.columns}
            items={paymentList.items}
            sort={paymentList.sort}
            selectable={false}
          />
        }
      />
    </AppPage>
  );
}

/** `details/drawer`: everything needed to decide, with the next request still in view. */
export function ReviewRequest({ version }: Props) {
  const { approverApp, selected, others, changes, details } =
    approvals(version);

  return (
    <DrawerLayout
      behind={
        <ListBehind
          app={approverApp}
          title="Approvals"
          selected={selected}
          siblings={others}
        />
      }
      label={selected}
      header={<ObjectHeader title={selected} status="0 of 1 approvals" />}
      content={
        <div className="divide-y divide-tpl-border">
          <ChangeList changes={changes} />
          <FieldList fields={details} />
        </div>
      }
      actions={<ActionBar actions={["Approve", "Reject"]} />}
    />
  );
}

/** `process/dialog`: one input, as a rejection without a reason helps nobody. */
export function RejectRequest({ version }: Props) {
  const { approverApp, selected, others, rejection } = approvals(version);
  const heading = "Reject request";

  return (
    <DialogLayout
      behind={
        <ListBehind
          app={approverApp}
          title="Approvals"
          selected={selected}
          siblings={others}
        />
      }
      label={heading}
      header={<PageHeader heading={heading} object={selected} />}
      contentLabel="Form"
      content={
        <div className="pb-4 pt-1">
          <FormFields
            fields={[
              {
                key: "rejection",
                label: "Reason, shown to the person who asked",
                type: "longText",
                value: rejection,
              },
            ]}
          />
        </div>
      }
      actions={<ActionBar actions={["Reject request", "Cancel"]} />}
    />
  );
}

/** `details/page` with eight eyes: who has approved, and who is missing. */
export function LargePayment({ version }: Props) {
  const { lastApproverApp, payment, paymentSection } = approvals(version);

  return (
    <AppPage app={lastApproverApp} current="Approvals">
      <PageLayout
        navigation={<BackLink label="Approvals" />}
        header={
          <ObjectHeader
            title={payment.title}
            status="2 of 3 approvals"
            isPage
          />
        }
        actions={<ActionBar actions={["Approve", "Reject"]} />}
        content={
          <div className="flex flex-col gap-6">
            <Notice title="Yours is the last approval">
              <p>The payment is sent as soon as you approve it.</p>
            </Notice>
            <Section title="Approvals">
              <ApprovalList steps={payment.steps} />
            </Section>
            <FieldSections sections={[paymentSection]} />
          </div>
        }
      />
    </AppPage>
  );
}

/** `start/personal`: what waits for this person comes first, from all areas. */
export function OwnRequests({ version }: Props) {
  const { approverApp, ownList, greeting } = approvals(version);
  const { personal } = start(version);

  return (
    <StartPage app={approverApp}>
      <StartLayout
        header={<PageHeader {...personal.header} heading={greeting} isPage />}
        actions={<ActionBar actions={personal.actions} hasNoPrimary />}
        areas={[
          {
            region: "Approvals",
            content: (
              <ListSection
                section={firstItems(ownList)}
                note="From all areas"
              />
            ),
          },
          { region: "Briefing", content: <Briefing {...personal.briefing} /> },
        ]}
        side={{
          region: "Often opened",
          content: <LinkList title="Often opened" links={personal.often} />,
        }}
      />
    </StartPage>
  );
}

/** `start/operations`: open requests as a number and a list, like other work that is stuck. */
export function TeamRequests({ version }: Props) {
  const { requesterApp, teamList, dashboard } = approvals(version);
  const { operations } = start(version);

  return (
    <StartOperations
      app={requesterApp}
      example={{
        ...operations,
        metrics: [
          {
            label: teamList.title,
            value: dashboard.total,
            comparison: dashboard.comparison,
          },
          ...operations.metrics.slice(0, 3),
        ],
        lists: [firstItems(teamList), ...operations.lists.slice(0, 1)],
      }}
    />
  );
}

/** A start page only shows the most urgent ones, and links to the rest. */
function firstItems(list: ListSectionData): ListSectionData {
  return { ...list, items: list.items.slice(0, 3) };
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="rounded-lg border border-tpl-border bg-tpl-surface px-4 pb-2 pt-5 sm:px-6">
      <h2 className="pb-1 font-semibold">{title}</h2>
      {children}
    </section>
  );
}
