import { useEffect, useState } from 'react';

export default function ScrollProgress() {
  const [value, setValue] = useState(0);

  useEffect(() => {
    const update = () => {
      const max = document.body.scrollHeight - window.innerHeight;
      const current = max > 0 ? (window.scrollY / max) * 100 : 0;
      setValue(Math.min(100, Math.max(0, current)));
    };

    update();
    window.addEventListener('scroll', update, { passive: true });
    return () => window.removeEventListener('scroll', update);
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ width: `${value}%` }} />
    </div>
  );
}
