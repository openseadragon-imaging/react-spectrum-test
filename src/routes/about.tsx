import { createFileRoute } from '@tanstack/react-router';
import * as React from 'react';
import { style } from '@react-spectrum/s2/style' with { type: 'macro' };

export const Route = createFileRoute('/about')({
  component: AboutComponent,
});

function AboutComponent() {
  return (
    <div
      className={style({
        height: 'full',
        margin: 0,
        padding: 4,
      })}
    >
      <h4>About</h4>
    </div>
  );
}
