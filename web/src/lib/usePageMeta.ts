import { useEffect } from "react";

/** Título, descrição e canonical próprios da página; ao sair, voltam os do index.html. */
export function usePageMeta({ title, description, path }: { title: string; description: string; path: string }) {
  useEffect(() => {
    const desc = document.querySelector<HTMLMetaElement>('meta[name="description"]');
    const canon = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const before = { title: document.title, desc: desc?.content ?? "", canon: canon?.href ?? "" };
    document.title = title;
    if (desc) desc.content = description;
    if (canon) canon.href = `https://metaemarketing.com.br${path}`;
    return () => {
      document.title = before.title;
      if (desc) desc.content = before.desc;
      if (canon) canon.href = before.canon;
    };
  }, [title, description, path]);
}
