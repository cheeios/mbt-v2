import { Suspense } from 'react';
import LockForm from './LockForm';

export default function EditorLockPage() {
  return (
    <Suspense fallback={null}>
      <LockForm />
    </Suspense>
  );
}
