import RouteEditor from '@/components/RouteEditor';

export default function RouteEditorPage() {
  return (
    <div
      style={{
        height: 'calc(100dvh - var(--nav-h))',
        marginTop: 'var(--nav-h)',
      }}
    >
      <RouteEditor />
    </div>
  );
}
