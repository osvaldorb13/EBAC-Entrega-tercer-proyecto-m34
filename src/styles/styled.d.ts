import "styled-components";
import { media } from "../../styles/media";

const Container = styled.div`
  max-width: 448px; /* móvil — base */

  ${media.md`
    max-width: 768px;  /* tablet+ */
  `}

  ${media.lg`
    max-width: 1200px; /* desktop+ */
  `}
`;

declare module "styled-components" {
  export interface DefaultTheme {
    colors: {
      primary: string;
      charcoal: string;
      cream: string;
      white: string;
    };
    fonts: {
      body: string;
      heading: string;
      checkout: string;
    };
  }
}
