import { Logo } from "@/components/Logo";

export function Footer() {
  return (
    <footer className="border-t border-line bg-panel/40">
      <div className="container-page py-10">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-xs text-center sm:text-left">
            <Logo />
            <p className="mt-3 text-sm text-white/45">
              Premium clinic appointment booking & live patient-queue
              management.
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm">
            <a href="#doctors" className="text-white/55 transition hover:text-white">
              Doctors
            </a>
            <a href="#queue" className="text-white/55 transition hover:text-white">
              Live Queue
            </a>
            <a href="#how" className="text-white/55 transition hover:text-white">
              How it works
            </a>
          </nav>
        </div>

        <div className="mt-8 border-t border-line pt-6 text-center text-xs text-white/40">
          © 2026 MediQueue Clinic · A Nexum Projects build
        </div>
      </div>
    </footer>
  );
}
