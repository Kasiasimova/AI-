/// <reference types="google.maps" />
import { useEffect, useState } from 'react';
import {
  APIProvider,
  AdvancedMarker,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import {
  ArrowUpRight,
  LocateFixed,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import {
  buildWhatsAppUrl,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  WHATSAPP_DISPLAY,
  WHATSAPP_TEL_URL,
} from '../data/studio';
import type { LanguageCode, LocalizedContent } from '../data/i18n';

interface ResolvedCityPlace {
  name: string;
  formattedAddress: string;
  location: google.maps.LatLngLiteral;
  viewport: google.maps.LatLngBounds | null;
}

interface BishkekMapSectionProps {
  lang: LanguageCode;
  labels: LocalizedContent['locationSection'];
  whatsappGreeting: string;
}

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

function BishkekMapController({
  lang,
  labels,
  whatsappGreeting,
  resolvedPlace,
  onResolved,
  onError,
}: {
  lang: LanguageCode;
  labels: LocalizedContent['locationSection'];
  whatsappGreeting: string;
  resolvedPlace: ResolvedCityPlace | null;
  onResolved: (place: ResolvedCityPlace) => void;
  onError: (message: string | null) => void;
}) {
  const map = useMap();
  const placesLibrary = useMapsLibrary('places');
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    if (!placesLibrary || !map) return;

    let cancelled = false;
    const apiLanguage = lang === 'kg' ? 'ky' : lang;

    const loadBishkek = async () => {
      try {
        // Places API (New): Place.searchByText
        // https://developers.google.com/maps/documentation/javascript/place-search?utm_campaign=gmp_mcp_codeassist_v1_aistudio
        const { places } = await placesLibrary.Place.searchByText({
          textQuery: labels.searchQuery,
          fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
          language: apiLanguage,
          region: 'KG',
          maxResultCount: 1,
        });

        if (cancelled) return;

        const firstPlace = places?.[0];
        if (!firstPlace?.location) {
          onError(labels.mapResolveError);
          return;
        }

        const coords: google.maps.LatLngLiteral = {
          lat: firstPlace.location.lat(),
          lng: firstPlace.location.lng(),
        };

        const placeData: ResolvedCityPlace = {
          name: firstPlace.displayName || labels.defaultCity,
          formattedAddress: firstPlace.formattedAddress || labels.defaultCity,
          location: coords,
          viewport: firstPlace.viewport ?? null,
        };

        onError(null);
        onResolved(placeData);

        if (firstPlace.viewport) {
          map.fitBounds(firstPlace.viewport);
        } else {
          map.panTo(coords);
          map.setZoom(12);
        }
      } catch (err: unknown) {
        if (cancelled) return;
        const msg = String(err);
        if (
          msg.includes('RESOURCE_EXHAUSTED') ||
          msg.includes('OVER_QUERY_LIMIT') ||
          msg.includes('429')
        ) {
          window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
        }
        onError(labels.mapLoadError);
      }
    };

    void loadBishkek();

    return () => {
      cancelled = true;
    };
  }, [
    placesLibrary,
    map,
    lang,
    labels.searchQuery,
    labels.defaultCity,
    labels.mapResolveError,
    labels.mapLoadError,
    onResolved,
    onError,
  ]);

  const handleRecenter = () => {
    if (!map || !resolvedPlace) return;
    if (resolvedPlace.viewport) {
      map.fitBounds(resolvedPlace.viewport);
    } else {
      map.panTo(resolvedPlace.location);
      map.setZoom(12);
    }
    setInfoOpen(true);
  };

  return (
    <>
      {resolvedPlace && (
        <>
          <AdvancedMarker
            ref={markerRef}
            position={resolvedPlace.location}
            title={`Kasi Sarlbk · ${resolvedPlace.name}`}
            onClick={() => setInfoOpen(true)}
          >
            <Pin
              background="#1D4ED8"
              borderColor="#0B0C10"
              glyphColor="#FFFFFF"
              scale={1.15}
            />
          </AdvancedMarker>

          {infoOpen && marker && (
            <InfoWindow
              anchor={marker}
              maxWidth={260}
              onCloseClick={() => setInfoOpen(false)}
            >
              <div className="p-1 space-y-1.5 text-[#0B0C10]">
                <p className="text-sm font-bold leading-snug">
                  {labels.mapInfoTitle}
                </p>
                <p className="text-xs text-[#52525B] leading-relaxed">
                  {resolvedPlace.formattedAddress}
                </p>
                <a
                  href={buildWhatsAppUrl(whatsappGreeting)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#1D4ED8] hover:underline pt-0.5"
                >
                  <span>WhatsApp {WHATSAPP_DISPLAY}</span>
                </a>
              </div>
            </InfoWindow>
          )}
        </>
      )}

      {resolvedPlace && (
        <button
          type="button"
          onClick={handleRecenter}
          aria-label={labels.recenterAria}
          className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/95 border border-[#E4E4E7] text-xs font-semibold text-[#0B0C10] shadow-xs hover:bg-[#0B0C10] hover:text-white transition-colors cursor-pointer"
        >
          <LocateFixed className="w-3.5 h-3.5" aria-hidden="true" />
          <span>{labels.recenterBtn}</span>
        </button>
      )}
    </>
  );
}

export function BishkekMapSection({
  lang,
  labels,
  whatsappGreeting,
}: BishkekMapSectionProps) {
  const [resolvedPlace, setResolvedPlace] = useState<ResolvedCityPlace | null>(null);
  const [mapError, setMapError] = useState<string | null>(null);

  return (
    <section
      id="location"
      className="border-t border-[#E4E4E7] bg-[#F7F7F9] py-20 lg:py-28"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <p className="text-xs font-semibold text-[#52525B]">{labels.kicker}</p>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0B0C10]">
                {labels.title}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#52525B]">
                {labels.lead}
              </p>
            </div>

            <div className="divide-y divide-[#E4E4E7] border-y border-[#E4E4E7]">
              <div className="py-4 flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#71717A]">{labels.cityLabel}</p>
                  <p className="text-sm font-semibold text-[#0B0C10] mt-0.5">
                    {resolvedPlace?.formattedAddress ?? labels.defaultCity}
                  </p>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(whatsappGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="group py-4 flex items-center justify-between gap-3 hover:text-[#1D4ED8] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <MessageCircle
                    className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs text-[#71717A]">{labels.whatsappLabel}</p>
                    <p className="font-mono text-sm font-medium text-[#0B0C10] group-hover:text-[#1D4ED8] tabular-nums mt-0.5">
                      {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#1D4ED8] shrink-0" aria-hidden="true" />
              </a>

              <a
                href={WHATSAPP_TEL_URL}
                className="group py-4 flex items-center justify-between gap-3 hover:text-[#1D4ED8] transition-colors"
              >
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-[#1D4ED8] mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-xs text-[#71717A]">{labels.phoneLabel}</p>
                    <p className="font-mono text-sm font-medium text-[#0B0C10] group-hover:text-[#1D4ED8] tabular-nums mt-0.5">
                      {WHATSAPP_DISPLAY}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#71717A] group-hover:text-[#1D4ED8] shrink-0" aria-hidden="true" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildWhatsAppUrl(whatsappGreeting)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] text-white text-sm font-semibold hover:bg-[#1E40AF] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{labels.whatsappBtn}</span>
              </a>

              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg border border-[#E4E4E7] bg-white text-sm font-semibold text-[#0B0C10] hover:bg-[#F7F7F9] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Instagram {INSTAGRAM_HANDLE}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-[400px] sm:h-[460px] lg:h-full lg:min-h-[460px] w-full rounded-2xl overflow-hidden border border-[#E4E4E7] bg-white">
              {MAPS_API_KEY ? (
                <APIProvider
                  apiKey={MAPS_API_KEY}
                  libraries={['places', 'marker']}
                  language="ru"
                  region="KG"
                >
                  <GoogleMap
                    mapId="DEMO_MAP_ID"
                    defaultCenter={{ lat: 0, lng: 0 }}
                    defaultZoom={2}
                    gestureHandling="cooperative"
                    streetViewControl={false}
                    mapTypeControl={false}
                    internalUsageAttributionIds={[
                      'gmp_mcp_codeassist_v1_aistudio',
                    ]}
                    className="w-full h-full"
                  >
                    <BishkekMapController
                      lang={lang}
                      labels={labels}
                      whatsappGreeting={whatsappGreeting}
                      resolvedPlace={resolvedPlace}
                      onResolved={setResolvedPlace}
                      onError={setMapError}
                    />
                  </GoogleMap>
                </APIProvider>
              ) : (
                <div className="h-full w-full flex flex-col items-center justify-center p-8 text-center space-y-2 bg-[#F7F7F9]">
                  <MapPin className="w-6 h-6 text-[#52525B]" aria-hidden="true" />
                  <p className="text-sm font-semibold text-[#0B0C10]">
                    {labels.mapMissingKeyTitle}
                  </p>
                  <p className="text-xs text-[#52525B] max-w-sm">
                    {labels.mapMissingKeyDesc}
                  </p>
                </div>
              )}

              {mapError && (
                <div className="absolute top-4 left-4 right-4 z-10 rounded-lg bg-white/95 border border-[#E4E4E7] px-4 py-2.5 text-xs text-[#0B0C10] shadow-xs">
                  {mapError}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
