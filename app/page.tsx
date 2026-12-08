"use client";

import { useState } from "react";
import { Clickable, type ClickableTextSize } from "@/ui/clickable";

const sizes: ClickableTextSize[] = ["xs", "sm", "base", "lg", "xl"];

export default function Home() {
  const [lastAction, setLastAction] = useState("아직 클릭하지 않았어요.");

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-4xl flex-col gap-8 px-6 pt-4 pb-12">
      <header className="space-y-2">
        <p className="text-sm font-medium text-accent">Minkiya / UI Playground</p>
        <h2 className="text-2xl font-semibold tracking-tight">Clickable</h2>
        <p className="text-sm text-muted">
          크기, 아이콘 위치 및 클릭 동작을 확인할 수 있습니다.
        </p>
      </header>

      <section id="button" className="space-y-4 rounded-2xl border border-border p-5">
        <h2 className="text-lg font-semibold">Clickable.Button</h2>
        <p className="text-sm text-muted">텍스트 크기에 따른 버튼 크기</p>
        <div className="flex flex-wrap items-center gap-3">
          {sizes.map((size) => (
            <Clickable.Button
              key={size}
              textSize={size}
              icon="plus"
              onClick={() => setLastAction("Button / " + size)}
            >
              {size}
            </Clickable.Button>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Clickable.Button icon="search" textSize="xl" iconPosition="right" onClick={() => setLastAction("Button / right icon")}>
            검색
          </Clickable.Button>
          <Clickable.Button onClick={() => setLastAction("Button / no icon")}>아이콘 없음</Clickable.Button>
          <Clickable.Button disabled icon="lock">Disabled</Clickable.Button>
        </div>
      </section>

      <section id="text" className="space-y-4 rounded-2xl border border-border p-5">
        <h2 className="text-lg font-semibold">Clickable.Text</h2>
        <p className="text-sm text-muted">패딩 없는 텍스트 액션 · Hover 시 Accent 색상</p>
        <div className="flex flex-wrap items-center gap-5">
          {sizes.map((size) => (
            <Clickable.Text key={size} textSize={size} icon="chevron-right" iconPosition="right" onClick={() => setLastAction("Text / " + size)}>
              {size}
            </Clickable.Text>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Clickable.Text icon="info" onClick={() => setLastAction("Text / left icon")}>안내</Clickable.Text>
          <Clickable.Text onClick={() => setLastAction("Text / no icon")}>아이콘 없음</Clickable.Text>
          <Clickable.Text disabled>Disabled</Clickable.Text>
        </div>
      </section>

      <section id="link" className="space-y-4 rounded-2xl border border-border p-5">
        <h2 className="text-lg font-semibold">Clickable.Link</h2>
        <p className="text-sm text-muted">Next.js Link를 활용한 페이지 내 이동</p>
        <div className="flex flex-wrap items-center gap-5">
          {sizes.map((size) => (
            <Clickable.Link key={size} href="#button" textSize={size} icon="arrow-up" iconPosition="right" onClick={() => setLastAction("Link / " + size)}>
              {size}
            </Clickable.Link>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-5">
          <Clickable.Link href="#text" icon="arrow-up" onClick={() => setLastAction("Link / left icon")}>Text로 이동</Clickable.Link>
          <Clickable.Link href="#button" onClick={() => setLastAction("Link / no icon")}>아이콘 없음</Clickable.Link>
        </div>
      </section>

      <section aria-live="polite" className="rounded-2xl bg-surface p-5">
        <p className="text-xs font-medium text-muted">Last Action</p>
        <p className="mt-2 text-sm text-foreground">{lastAction}</p>
      </section>
    </main>
  );
}
