import { createFileRoute } from '@tanstack/react-router';
import * as React from 'react';
//import { style } from '@react-spectrum/s2/style' with { type: 'macro' };

export const Route = createFileRoute('/')({
  component: HomeComponent,
});

// function HomeComponent() {
//   return (
//     <div
//       className={style({
//         height: 'full',
//         margin: 0,
//         padding: 4,
//       })}
//     >
//       <h4>Welcome Home!</h4>
//     </div>
//   );
// }
function HomeComponent() {
  return (
    <div>
      <h4>Welcome Home!</h4>
    </div>
  );
}
