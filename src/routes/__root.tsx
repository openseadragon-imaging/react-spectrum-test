import * as React from 'react';
import { Provider } from '@react-spectrum/s2';
import {
  Link,
  Outlet,
  createRootRoute,
  useRouter,
  useNavigate,
  useLocation,
  type NavigateOptions,
  type ToOptions,
  createFileRoute,
} from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { style } from '@react-spectrum/s2/style' with { type: 'macro' };
import { Tabs, TabList, Tab, TabPanel } from '@react-spectrum/s2';

// Configure the type of the `href` and `routerOptions` props on all React Spectrum components.
declare module '@react-spectrum/s2' {
  interface RouterConfig {
    href: ToOptions;
    routerOptions: Omit<NavigateOptions, keyof ToOptions>;
  }
}

export const Route = createRootRoute({
  component: RootComponent,
});

function RootComponent() {
  let router = useRouter();
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <Provider
      locale="en-US"
      elementType="div"
      styles={style({
        display: 'flex',
        flexDirection: 'column',
        height: '100vh',
        width: '100vw',
        margin: 0,
        padding: 0,
        backgroundColor: 'blue-subtle',
        color: 'white',
      })}
      router={{
        navigate: (href, opts) => {
          if (typeof href === 'string') return;
          return router.navigate({ href, ...opts });
        },
        useHref: (href) => {
          if (typeof href === 'string') return href;
          return router.buildLocation(href).href;
        },
      }}
    >
      <Tabs
        aria-label="Tabs"
        density="compact"
        styles={style({
          minWidth: 250,
          width: 'full',
        })}
        onSelectionChange={(key) => {
          navigate({ to: key.toString() });
        }}
        selectedKey={ location.href }
      >
        <TabList aria-label="Tabs">
          <Tab id="/">Home</Tab>
          <Tab id="/nospectrumstyle">NoSpectrumStyle</Tab>
          <Tab id="/about">About</Tab>
        </TabList>
      </Tabs>
      <div
        className={style({
          flexGrow: 1,
          width: 'full',
          margin: 0,
          padding: 4,
          overflow: 'hidden',
        })}
      >
        <Outlet />
      </div>
      {/* <div className="p-2 flex gap-2 text-lg">
      </div>
      <hr />
      <Outlet />
      <TanStackRouterDevtools position="bottom-right">
      */}
    </Provider>
  );
}
