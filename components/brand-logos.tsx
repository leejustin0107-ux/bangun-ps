export type BrandId = "new-hope" | "gold-coin" | "leong-hup" | "medion";

type BrandLogoProps = {
  brand: BrandId;
  className?: string;
};

export function BrandLogo({ brand, className }: BrandLogoProps) {
  switch (brand) {
    case "new-hope":
      return (
        <svg
          viewBox="0 0 180 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Logo New Hope"
        >
          <circle cx="24" cy="24" r="17" fill="#1F6F3D" />
          <path
            d="M14 29C17.5 21 23 16 32 14.5C29 22 25.5 27.5 18.5 31.5L14 29Z"
            fill="#E33226"
          />
          <path
            d="M15 31C21 29.5 27 28 34 29.5C29.5 34.5 21.5 35.5 15 31Z"
            fill="#F3C13A"
          />
          <text
            x="50"
            y="24"
            fill="#1B2A1E"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="800"
            fontSize="15.5"
            letterSpacing="0.03em"
          >
            NEW HOPE
          </text>
          <text
            x="50"
            y="36"
            fill="#566358"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="600"
            fontSize="8.2"
            letterSpacing="0.14em"
          >
            INDONESIA
          </text>
        </svg>
      );

    case "gold-coin":
      return (
        <svg
          viewBox="0 0 180 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Logo Gold Coin"
        >
          <circle cx="24" cy="24" r="17" fill="#C98A1A" />
          <circle cx="24" cy="24" r="13" stroke="#F9E3A6" strokeWidth="1.6" />
          <path
            d="M27.8 19.6C26.7 18.4 25.3 17.8 23.6 17.8C20.2 17.8 17.8 20.4 17.8 24C17.8 27.6 20.2 30.2 23.8 30.2C26.6 30.2 28.8 28.5 29.2 25.6H24.1V23.1H32V24.4C32 29.6 28.6 32.8 23.7 32.8C18.4 32.8 14.8 29.1 14.8 24C14.8 18.9 18.5 15.2 23.7 15.2C26.5 15.2 28.8 16.2 30.3 18L27.8 19.6Z"
            fill="#FFF7DF"
          />
          <text
            x="50"
            y="24"
            fill="#2B2111"
            fontFamily="Georgia, serif"
            fontWeight="700"
            fontSize="16"
            letterSpacing="0.02em"
          >
            GOLD COIN
          </text>
          <text
            x="50"
            y="36"
            fill="#7D6231"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="600"
            fontSize="8.2"
            letterSpacing="0.14em"
          >
            ANIMAL NUTRITION
          </text>
        </svg>
      );

    case "leong-hup":
      return (
        <svg
          viewBox="0 0 180 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Logo Leong Hup"
        >
          <rect x="7" y="7" width="34" height="34" rx="8" fill="#B91C22" />
          <path
            d="M15 16H18.8V28.5H24.5V31.8H15V16ZM26.2 16H30V22.2H33.6V16H37.4V31.8H33.6V25.4H30V31.8H26.2V16Z"
            fill="#FFFFFF"
            transform="scale(0.86) translate(3.8, 3.8)"
          />
          <text
            x="50"
            y="24"
            fill="#1D2638"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="800"
            fontSize="15.2"
            letterSpacing="0.03em"
          >
            LEONG HUP
          </text>
          <text
            x="50"
            y="36"
            fill="#6A4547"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="600"
            fontSize="8.2"
            letterSpacing="0.14em"
          >
            POULTRY &amp; FEED
          </text>
        </svg>
      );

    case "medion":
      return (
        <svg
          viewBox="0 0 180 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={className}
          role="img"
          aria-label="Logo Medion"
        >
          <path
            d="M24 7L39 12.5V23.8C39 32.1 32.7 38.4 24 41.5C15.3 38.4 9 32.1 9 23.8V12.5L24 7Z"
            fill="#135A9E"
          />
          <path
            d="M16 30.5V17.5H19.4L24 24.4L28.6 17.5H32V30.5H28.8V22.4L24.7 28.4H23.3L19.2 22.4V30.5H16Z"
            fill="#FFFFFF"
          />
          <text
            x="50"
            y="24"
            fill="#0F355C"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="800"
            fontSize="16"
            letterSpacing="0.06em"
          >
            MEDION
          </text>
          <text
            x="50"
            y="36"
            fill="#4B6680"
            fontFamily="Arial, Helvetica, sans-serif"
            fontWeight="600"
            fontSize="8.2"
            letterSpacing="0.13em"
          >
            ANIMAL HEALTH
          </text>
        </svg>
      );
  }
}
