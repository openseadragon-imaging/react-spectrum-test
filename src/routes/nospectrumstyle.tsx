import { createFileRoute } from '@tanstack/react-router';
import * as React from 'react';
//import { style } from '@react-spectrum/s2/style' with { type: 'macro' };

export const Route = createFileRoute('/nospectrumstyle')({
  component: NoSpectrumStyleComponent,
});

// function NoSpectrumStyleComponent() {
//   return (
//     <div
//       className={style({
//         height: 'full',
//         margin: 0,
//         padding: 4,
//       })}
//     >
//       <h4>Spectrum style macro!</h4>
//     </div>
//   );
// }
function NoSpectrumStyleComponent() {
  return (
    <div>
      <h4>No React Spectrum style macro!</h4>
    </div>
  );
}
