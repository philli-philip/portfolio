export default function StatusLabel({ status }: { status: string }) {
  return (
    <span className="inline-block rounded-md bg-tpl-muted px-2 py-0.5 text-sm">
      {status}
    </span>
  );
}
