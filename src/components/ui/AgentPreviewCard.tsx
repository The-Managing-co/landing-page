import React from 'react';
import { Menu, MessageSquare, Bell, ChevronRight, Zap, Play } from 'lucide-react';

/** Editorial UI showcase card aligned with the brand color palette (#0A0A0A, #292929, #E9CA32, #F0EDE4). */
export default function AgentPreviewCard() {
  return (
    <div
      className="relative flex aspect-[4/4.1] w-full flex-col justify-end overflow-hidden rounded-2xl border border-[#0A0A0A]/10 dark:border-white/15 p-4 sm:p-5 shadow-xl shadow-black/20"
      style={{
        background:
          'radial-gradient(circle at 50% 0%, rgba(233, 202, 50, 0.14) 0%, transparent 55%), linear-gradient(160deg, #292929 0%, #171717 52%, #0D0D0D 100%)',
      }}
    >
      {/* Floating Top Prompt Pill */}
      <div className="mb-3 flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-[#0A0A0A]/75 px-3.5 py-2.5 text-xs font-medium text-[#F0EDE4] backdrop-blur-md shadow-lg">
        <Zap className="h-3.5 w-3.5 text-[#E9CA32]" />
        <span>Build a marketing agent</span>
      </div>

      {/* Elevated Workspace Card */}
      <div className="w-full rounded-xl bg-white dark:bg-[#111111] p-4 text-left text-[#0A0A0A] dark:text-[#F0EDE4] shadow-2xl border border-[#0A0A0A]/5 dark:border-white/10 transition-colors duration-300">
        {/* Top App Bar */}
        <div className="mb-3 flex items-center justify-between border-b border-[#0A0A0A]/8 dark:border-[#414141]/50 pb-2.5">
          <div className="flex items-center gap-2">
            <Menu className="h-3.5 w-3.5 text-[#414141] dark:text-[#F0EDE4]/60" />
            <span className="text-xs font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">Agents</span>
          </div>
          <div className="flex items-center gap-2 text-[#414141] dark:text-[#F0EDE4]/50">
            <MessageSquare className="h-3.5 w-3.5" />
            <Bell className="h-3.5 w-3.5" />
          </div>
        </div>

        {/* Breadcrumb */}
        <div className="mb-2.5 flex items-center gap-1 text-[10px] text-[#414141]/70 dark:text-[#F0EDE4]/45">
          <span>Agents</span>
          <ChevronRight className="h-3 w-3" />
          <span className="font-medium text-[#292929] dark:text-[#F0EDE4]/80">Marketing Assistant</span>
        </div>

        {/* Agent Title */}
        <div className="mb-3.5 flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-md bg-[#0A0A0A] dark:bg-[#E9CA32] text-[#F0EDE4] dark:text-[#0A0A0A]">
            <Play className="h-3 w-3 fill-current" />
          </div>
          <span className="text-xs sm:text-sm font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">
            Marketing Assistant
          </span>
        </div>

        {/* Status Metadata Rows */}
        <div className="space-y-2 text-[11px]">
          <div className="flex items-center justify-between">
            <span className="text-[#414141]/75 dark:text-[#F0EDE4]/50">Status :</span>
            <span className="rounded-full bg-[#E9CA32]/20 px-2 py-0.5 text-[10px] font-medium text-[#0A0A0A] dark:text-[#E9CA32]">
              Completed
            </span>
          </div>

          <div className="flex items-center justify-between gap-3">
            <span className="text-[#414141]/75 dark:text-[#F0EDE4]/50">Progress :</span>
            <div className="flex items-center gap-2">
              <span className="font-semibold text-[#0A0A0A] dark:text-[#F0EDE4]">80%</span>
              <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#F0EDE4] dark:bg-[#292929]">
                <div className="h-full w-4/5 rounded-full bg-[#E9CA32]" />
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-[#414141]/75 dark:text-[#F0EDE4]/50">Dates :</span>
            <span className="font-medium text-[#292929] dark:text-[#F0EDE4]/80">Nov 15, 2026 → Jan 01, 2027</span>
          </div>

          <div className="flex items-center justify-between pt-0.5">
            <span className="text-[#414141]/75 dark:text-[#F0EDE4]/50">Project Manager :</span>
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#0A0A0A] dark:bg-[#E9CA32] text-[9px] font-semibold text-[#F0EDE4] dark:text-[#0A0A0A]">
              TM
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
