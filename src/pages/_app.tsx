import type { AppProps, AppContext } from "next/app";
import { trpc } from "@/shared/api";
import { SessionProvider, getSession, useSession } from "next-auth/react";
import { CreateEventButton } from "@/entities/event";

import "@/app/global.css";

function AppContent({ Component, pageProps }: AppProps) {
  const { data: session, status } = useSession();
  const isAuthenticated = status === "authenticated";

  return (
    <>
      <CreateEventButton
        isAuthenticated={isAuthenticated}
        userName={session?.user?.name}
      />
      <Component {...pageProps} />
    </>
  );
}

function App({ Component, pageProps }: AppProps) {
  return (
    <div className="mx-auto max-w-4xl">
      <SessionProvider session={pageProps.session}>
        <AppContent Component={Component} pageProps={pageProps} />
      </SessionProvider>
    </div>
  );
}

App.getInitialProps = async (ctx: AppContext) => {
  return {
    pageProps: {
      session: await getSession(ctx.ctx),
    },
  };
};

export default trpc.withTRPC(App);
