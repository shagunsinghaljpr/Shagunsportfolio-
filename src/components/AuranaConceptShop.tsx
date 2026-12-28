import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Code2,
  Minus,
  Plus,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Trash2,
} from 'lucide-react';
import { getGalleryByPosition } from '../data/auranaCaseStudyData';
import type { AuranaArtworkItem } from '../data/auranaData';
import {
  AURANA_SHOP_STORAGE_KEY,
  DEFAULT_SHOP_CATALOGUE,
  addOrMergeCartLine,
  cloneCatalogue,
  formatINRFromPaise,
  priceCartLines,
  removeCartLine,
  submitDemoOrder,
  updateCartLineQuantity,
  updateVariantStockAsRole,
  validateDemoEnquiry,
  type CartLine,
  type DemoEnquiry,
  type DemoOrderReceipt,
  type DemoRole,
  type FinishId,
  type ShopProduct,
} from '../utils/auranaShopEngine';

interface AuranaConceptShopProps {
  selectedProductId: string | null;
  onSelectProductId: (id: string | null) => void;
  onOpenArtwork: (item: AuranaArtworkItem, trigger: HTMLElement | null) => void;
  onRecordEvent: (eventName: string) => void;
  onReturnToCaseStudy: () => void;
}

type ShopTab = 'collection' | 'bag' | 'contact' | 'admin' | 'how';

interface StoredShopState {
  version: 1;
  cart: CartLine[];
  catalogue: ShopProduct[];
  receipts: DemoOrderReceipt[];
  enquiries: DemoEnquiry[];
}

function readStoredState(): StoredShopState | null {
  try {
    const raw = window.localStorage.getItem(AURANA_SHOP_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<StoredShopState>;
    if (parsed.version !== 1 || !Array.isArray(parsed.cart)) return null;
    return {
      version: 1,
      cart: parsed.cart,
      catalogue: Array.isArray(parsed.catalogue) && parsed.catalogue.length > 0 ? parsed.catalogue : cloneCatalogue(DEFAULT_SHOP_CATALOGUE),
      receipts: Array.isArray(parsed.receipts) ? parsed.receipts : [],
      enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
    };
  } catch {
    return null;
  }
}

export const AuranaConceptShop: React.FC<AuranaConceptShopProps> = ({
  selectedProductId,
  onSelectProductId,
  onOpenArtwork,
  onRecordEvent,
  onReturnToCaseStudy,
}) => {
  const [hydrated, setHydrated] = useState(false);
  const [catalogue, setCatalogue] = useState<ShopProduct[]>(() => cloneCatalogue(DEFAULT_SHOP_CATALOGUE));
  const [cart, setCart] = useState<CartLine[]>([]);
  const [receipts, setReceipts] = useState<DemoOrderReceipt[]>([]);
  const [enquiries, setEnquiries] = useState<DemoEnquiry[]>([]);

  const [tab, setTab] = useState<ShopTab>('collection');
  const [finishFilter, setFinishFilter] = useState<FinishId | 'all'>('all');
  const [viewMode, setViewMode] = useState<'packaging' | 'texture' | 'application'>('packaging');
  const [selectedVariantByProduct, setSelectedVariantByProduct] = useState<Record<string, string>>({
    'prod-aura-beam': 'var-beam-champagne',
    'prod-glow-veil': 'var-veil-peach',
    'prod-aura-tint': 'var-tint-petal',
  });
  const [qtyInput, setQtyInput] = useState(1);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [checkoutKey, setCheckoutKey] = useState<string>(() => `AUR-DEMO-${Math.floor(1000 + Math.random() * 9000)}`);
  const [guestName, setGuestName] = useState('Riya (Synthetic Guest)');
  const [activeReceipt, setActiveReceipt] = useState<DemoOrderReceipt | null>(null);

  // Role simulation (UI simulation only)
  const [role, setRole] = useState<DemoRole>('guest');
  const [adminMessage, setAdminMessage] = useState<string | null>(null);

  // Demo contact form
  const [enqTopic, setEnqTopic] = useState('Finish comparison help');
  const [enqName, setEnqName] = useState('');
  const [enqMessage, setEnqMessage] = useState('');
  const [enqErrors, setEnqErrors] = useState<Partial<Record<'topic' | 'sampleName' | 'message', string>>>({});
  const [enqSuccess, setEnqSuccess] = useState<string | null>(null);

  useEffect(() => {
    const stored = readStoredState();
    if (stored) {
      setCatalogue(stored.catalogue);
      setCart(stored.cart);
      setReceipts(stored.receipts);
      setEnquiries(stored.enquiries);
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      const payload: StoredShopState = {
        version: 1,
        cart,
        catalogue,
        receipts,
        enquiries,
      };
      window.localStorage.setItem(AURANA_SHOP_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota errors in restricted preview sessions
    }
  }, [hydrated, cart, catalogue, receipts, enquiries]);

  const activeProduct = useMemo(
    () => catalogue.find((p) => p.id === selectedProductId) ?? null,
    [catalogue, selectedProductId],
  );

  useEffect(() => {
    if (selectedProductId) {
      setTab('collection');
      setQtyInput(1);
      setViewMode('packaging');
    }
  }, [selectedProductId]);

  const filteredProducts = useMemo(
    () =>
      finishFilter === 'all'
        ? catalogue
        : catalogue.filter((p) => p.finishId === finishFilter),
    [catalogue, finishFilter],
  );

  const pricedBag = useMemo(() => priceCartLines(cart, catalogue), [cart, catalogue]);
  const totalBagCount = useMemo(
    () => cart.reduce((sum, l) => sum + l.quantity, 0),
    [cart],
  );

  const handleResetDemo = () => {
    const fresh = cloneCatalogue(DEFAULT_SHOP_CATALOGUE);
    setCatalogue(fresh);
    setCart([]);
    setReceipts([]);
    setEnquiries([]);
    setActiveReceipt(null);
    setFinishFilter('all');
    onSelectProductId(null);
    setRole('guest');
    setFeedback('Concept shop reset to default sample data.');
    setAdminMessage(null);
    setEnqSuccess(null);
    setCheckoutKey(`AUR-DEMO-${Math.floor(1000 + Math.random() * 9000)}`);
    try {
      window.localStorage.removeItem(AURANA_SHOP_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const handleAddToBag = (product: ShopProduct) => {
    const variantId =
      selectedVariantByProduct[product.id] ?? product.variants.find((v) => v.available)?.id ?? product.variants[0].id;
    const result = addOrMergeCartLine(cart, product.id, variantId, qtyInput, catalogue);
    if (result.error) {
      setFeedback(result.error);
      return;
    }
    setCart(result.cart);
    setActiveReceipt(null);
    onRecordEvent('add_to_bag');
    const chosenVariant = product.variants.find((v) => v.id === variantId);
    setFeedback(`Added ${qtyInput} × ${product.name} (${chosenVariant?.shadeName ?? ''}) to demo bag.`);
  };

  const handleQtyChange = (line: CartLine, nextQty: number) => {
    const res = updateCartLineQuantity(cart, line.productId, line.variantId, nextQty, catalogue);
    setCart(res.cart);
    if (res.error) setFeedback(res.error);
  };

  const handleRemove = (line: CartLine) => {
    setCart(removeCartLine(cart, line.productId, line.variantId));
    setFeedback('Item removed from demo bag.');
  };

  const handleCompleteOrder = () => {
    const res = submitDemoOrder({
      cart,
      catalogue,
      customerLabel: guestName,
      idempotencyKey: checkoutKey,
      existingReceipts: receipts,
    });
    if (res.error) {
      setFeedback(res.error);
      return;
    }
    if (res.receipt) {
      setCart(res.nextCart);
      setActiveReceipt(res.receipt);
      if (!res.duplicatePrevented) {
        setReceipts((prev) => [res.receipt!, ...prev]);
        onRecordEvent('demo_complete');
      }
      setFeedback(
        res.duplicatePrevented
          ? 'Duplicate submission prevented — displaying the existing sample receipt.'
          : 'Simulated order completed locally. No payment was taken and nothing was sent.',
      );
      setCheckoutKey(`AUR-DEMO-${Math.floor(1000 + Math.random() * 9000)}`);
    }
  };

  const handleEnquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const check = validateDemoEnquiry({ topic: enqTopic, sampleName: enqName, message: enqMessage });
    setEnqErrors(check.errors);
    if (!check.valid) {
      setEnqSuccess(null);
      return;
    }
    const nextEnq: DemoEnquiry = {
      id: `ENQ-${Date.now()}`,
      topic: enqTopic,
      sampleName: enqName.trim(),
      message: enqMessage.trim(),
      createdAt: new Date().toISOString(),
    };
    setEnquiries((prev) => [nextEnq, ...prev]);
    setEnqName('');
    setEnqMessage('');
    setEnqSuccess('Demo enquiry saved locally. Nothing was sent.');
    onRecordEvent('enquiry_saved');
  };

  const handleStockUpdate = (productId: string, variantId: string, nextStock: number, nextAvailable: boolean) => {
    const res = updateVariantStockAsRole({
      role,
      catalogue,
      productId,
      variantId,
      stock: nextStock,
      available: nextAvailable,
    });
    setAdminMessage(res.message);
    if (res.allowed) {
      setCatalogue(res.catalogue);
    }
  };

  return (
    <div className="mt-8 border border-[#D9C6AF] bg-[#FBF8F2]">
      {/* Persistent Concept Shop Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D9C6AF] bg-[#EFE8DB] px-5 py-3.5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="border border-[#444B35] bg-[#444B35] px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#F7F3EA]">
            Concept shop · simulated checkout
          </span>
          <span className="text-xs font-medium text-[#382419]">
            Sample prices in INR · No live payment or shipment
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={handleResetDemo}
            className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#747956] hover:text-[#382419]"
          >
            <RotateCcw className="h-3 w-3" aria-hidden="true" />
            <span>Reset demo</span>
          </button>
          <button
            type="button"
            onClick={onReturnToCaseStudy}
            className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#444B35] underline underline-offset-4 hover:text-[#382419]"
          >
            <ArrowLeft className="h-3 w-3" aria-hidden="true" />
            <span>Return to case study</span>
          </button>
        </div>
      </div>

      {/* Navigation Tabs + Role Simulation */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4D7C5] px-5 py-3">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Concept shop sections">
          {(
            [
              { id: 'collection', label: 'Shop all' },
              { id: 'bag', label: `Bag (${totalBagCount})` },
              { id: 'contact', label: 'Demo contact' },
              { id: 'admin', label: 'Admin & stock' },
              { id: 'how', label: 'How this works' },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={tab === t.id}
              onClick={() => {
                setTab(t.id);
                if (t.id === 'bag') onRecordEvent('bag_view');
                if (t.id === 'collection') onRecordEvent('collection_view');
              }}
              className={`border px-3.5 py-1.5 text-[11px] font-semibold uppercase tracking-[0.1em] transition-colors ${
                tab === t.id
                  ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                  : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#382419] hover:border-[#747956]'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        <label className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#747956]">
          <span>Simulate role:</span>
          <select
            aria-label="Simulate role for concept shop UI"
            value={role}
            onChange={(e) => {
              setRole(e.target.value as DemoRole);
              setAdminMessage(null);
            }}
            className="border border-[#D9C6AF] bg-[#F7F3EA] px-2.5 py-1 text-xs font-medium normal-case tracking-normal text-[#382419] focus:border-[#444B35] focus:outline-none"
          >
            <option value="guest">Guest</option>
            <option value="shopper">Demo shopper</option>
            <option value="admin">Admin (UI simulation)</option>
          </select>
        </label>
      </div>

      {feedback && (
        <div
          role="status"
          aria-live="polite"
          className="border-b border-[#D9C6AF] bg-[#F7F3EA] px-5 py-2.5 text-xs font-medium text-[#444B35]"
        >
          {feedback}
        </div>
      )}

      <div className="p-5 sm:p-7">
        {/* COLLECTION / PRODUCT DETAIL */}
        {tab === 'collection' && !activeProduct && (
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[10.5px] font-semibold tracking-[0.14em] uppercase text-[#747956]">
                  Finish filter:
                </span>
                {(
                  [
                    { id: 'all', label: 'All (3)' },
                    { id: 'light', label: 'Touch of light' },
                    { id: 'flush', label: 'Soft flush' },
                    { id: 'tint', label: 'Wash of colour' },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFinishFilter(f.id)}
                    className={`border px-3 py-1 text-xs transition-colors ${
                      finishFilter === f.id
                        ? 'border-[#444B35] bg-[#444B35] text-[#F7F3EA]'
                        : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#382419] hover:border-[#747956]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
                {finishFilter !== 'all' && (
                  <button
                    type="button"
                    onClick={() => setFinishFilter('all')}
                    className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[#B35D53] underline underline-offset-4"
                  >
                    Reset filter
                  </button>
                )}
              </div>
              <p className="text-xs text-[#6E5C4D]">
                Sample subtotal in bag:{' '}
                <strong className="font-semibold text-[#382419]">
                  {formatINRFromPaise(pricedBag.totalPaise)}
                </strong>
              </p>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-3">
              {filteredProducts.map((product) => {
                const art = getGalleryByPosition(product.packagingArtworkPos);
                const selectedVarId =
                  selectedVariantByProduct[product.id] ?? product.variants[0].id;
                const activeVar =
                  product.variants.find((v) => v.id === selectedVarId) ?? product.variants[0];
                return (
                  <article key={product.id} className="flex flex-col border border-[#D9C6AF] bg-[#F7F3EA] p-4">
                    {art && (
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProductId(product.id);
                          onRecordEvent('product_view');
                        }}
                        className="aspect-[4/5] w-full overflow-hidden border border-[#E4D7C5] bg-[#EFE8DB] p-2"
                        aria-label={`View product details for ${product.name}`}
                      >
                        <img
                          src={art.imageUrl}
                          alt={art.altText}
                          loading="lazy"
                          className="h-full w-full object-contain"
                        />
                      </button>
                    )}
                    <p className="mt-3 text-[10px] font-semibold tracking-[0.14em] uppercase text-[#747956]">
                      {product.finishLabel} · {product.formatLabel}
                    </p>
                    <h3
                      className="mt-1 text-xl font-medium text-[#382419]"
                      style={{ fontFamily: "'Playfair Display', serif" }}
                    >
                      {product.name}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#444B35]">
                      {formatINRFromPaise(product.pricePaise)}{' '}
                      <span className="text-[11px] font-normal text-[#6E5C4D]">(sample price)</span>
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[#5D4B3D]">{product.shortDesc}</p>

                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {product.variants.map((v) => {
                        const isSelected = activeVar.id === v.id;
                        return (
                          <button
                            key={v.id}
                            type="button"
                            disabled={!v.available || v.stock <= 0}
                            onClick={() => {
                              setSelectedVariantByProduct((prev) => ({ ...prev, [product.id]: v.id }));
                              onRecordEvent('shade_select');
                            }}
                            aria-pressed={isSelected}
                            className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[11px] transition-colors ${
                              isSelected
                                ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                                : 'border-[#D9C6AF] bg-[#FBF8F2] text-[#382419]'
                            } disabled:cursor-not-allowed disabled:opacity-45`}
                          >
                            <span
                              className="inline-block h-3 w-3 border border-[#382419]/30"
                              style={{ backgroundColor: v.swatchHex }}
                              aria-hidden="true"
                            />
                            <span>{v.shadeName}</span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="mt-auto flex flex-wrap items-center gap-2 pt-4">
                      <button
                        type="button"
                        onClick={() => {
                          setQtyInput(1);
                          handleAddToBag(product);
                        }}
                        disabled={!activeVar.available || activeVar.stock <= 0}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 bg-[#444B35] px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#F7F3EA] hover:bg-[#382419] disabled:opacity-45"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add to bag</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectProductId(product.id);
                          onRecordEvent('product_view');
                        }}
                        className="border border-[#382419] px-3 py-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#382419] hover:bg-[#382419] hover:text-[#F7F3EA]"
                      >
                        Details
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'collection' && activeProduct && (() => {
          const viewPos =
            viewMode === 'packaging'
              ? activeProduct.packagingArtworkPos
              : viewMode === 'texture'
                ? activeProduct.textureArtworkPos
                : activeProduct.applicationArtworkPos;
          const art = getGalleryByPosition(viewPos);
          const selectedVarId =
            selectedVariantByProduct[activeProduct.id] ?? activeProduct.variants[0].id;
          const activeVar =
            activeProduct.variants.find((v) => v.id === selectedVarId) ?? activeProduct.variants[0];

          return (
            <div>
              <button
                type="button"
                onClick={() => onSelectProductId(null)}
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#444B35] hover:text-[#382419]"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Back to collection</span>
              </button>

              <div className="mt-5 grid gap-8 lg:grid-cols-12 lg:items-start">
                <div className="lg:col-span-6">
                  <div className="mb-3 flex flex-wrap gap-2">
                    {(
                      [
                        { id: 'packaging', label: 'Packaging' },
                        { id: 'texture', label: 'Swatch / Texture' },
                        { id: 'application', label: 'Application' },
                      ] as const
                    ).map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setViewMode(m.id)}
                        className={`border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.1em] ${
                          viewMode === m.id
                            ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                            : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#382419]'
                        }`}
                      >
                        {m.label}
                      </button>
                    ))}
                  </div>
                  {art && (
                    <button
                      type="button"
                      onClick={(e) => onOpenArtwork(art, e.currentTarget)}
                      className="block w-full border border-[#D9C6AF] bg-[#EFE8DB] p-3"
                      aria-label={`Open full view of ${art.title}`}
                    >
                      <div className="aspect-[4/5] w-full overflow-hidden bg-[#F7F3EA]">
                        <img src={art.imageUrl} alt={art.altText} className="h-full w-full object-contain" />
                      </div>
                      <p className="mt-2 text-xs font-medium text-[#382419]">{art.title}</p>
                    </button>
                  )}
                </div>

                <div className="lg:col-span-6">
                  <p className="text-[10.5px] font-semibold tracking-[0.16em] uppercase text-[#747956]">
                    {activeProduct.finishLabel} · {activeProduct.formatLabel}
                  </p>
                  <h3
                    className="mt-1.5 text-3xl font-medium text-[#382419]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {activeProduct.name}
                  </h3>
                  <p className="mt-2 text-xl font-semibold text-[#444B35]">
                    {formatINRFromPaise(activeProduct.pricePaise)}{' '}
                    <span className="text-xs font-normal text-[#6E5C4D]">(illustrative sample price)</span>
                  </p>
                  <p className="mt-3 text-[13.5px] leading-relaxed text-[#5D4B3D]">
                    {activeProduct.shortDesc}
                  </p>

                  <div className="mt-5">
                    <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#747956]">
                      Select shade
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeProduct.variants.map((v) => {
                        const isSelected = activeVar.id === v.id;
                        return (
                          <button
                            key={v.id}
                            type="button"
                            disabled={!v.available || v.stock <= 0}
                            aria-pressed={isSelected}
                            onClick={() => {
                              setSelectedVariantByProduct((prev) => ({
                                ...prev,
                                [activeProduct.id]: v.id,
                              }));
                              onRecordEvent('shade_select');
                            }}
                            className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs font-medium ${
                              isSelected
                                ? 'border-[#382419] bg-[#382419] text-[#F7F3EA]'
                                : 'border-[#D9C6AF] bg-[#F7F3EA] text-[#382419]'
                            } disabled:cursor-not-allowed disabled:opacity-45`}
                          >
                            <span
                              className="inline-block h-3.5 w-3.5 border border-[#382419]/30"
                              style={{ backgroundColor: v.swatchHex }}
                              aria-hidden="true"
                            />
                            <span>
                              {v.shadeName} ({v.available && v.stock > 0 ? `${v.stock} sample left` : 'Unavailable'})
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-4">
                    <div className="inline-flex items-center border border-[#D9C6AF] bg-[#F7F3EA]">
                      <button
                        type="button"
                        aria-label="Decrease quantity"
                        onClick={() => setQtyInput((q) => Math.max(1, q - 1))}
                        className="px-3 py-2 text-[#382419] hover:bg-[#EFE8DB]"
                      >
                        <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                      <span className="min-w-[2.2rem] text-center text-sm font-semibold text-[#382419]">
                        {qtyInput}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() => setQtyInput((q) => Math.min(Math.max(1, activeVar.stock), q + 1))}
                        className="px-3 py-2 text-[#382419] hover:bg-[#EFE8DB]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAddToBag(activeProduct)}
                      disabled={!activeVar.available || activeVar.stock <= 0}
                      className="inline-flex items-center gap-2 bg-[#444B35] px-6 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7F3EA] hover:bg-[#382419] disabled:opacity-45"
                    >
                      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                      <span>Add to demo bag</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setTab('bag');
                        onRecordEvent('bag_view');
                      }}
                      className="text-xs font-semibold text-[#444B35] underline underline-offset-4"
                    >
                      Go to bag ({totalBagCount})
                    </button>
                  </div>
                </div>
              </div>
            </div>
          );
        })()}

        {/* BAG & SIMULATED CHECKOUT */}
        {tab === 'bag' && (
          <div className="space-y-6">
            {activeReceipt && (
              <div className="border-2 border-[#747956] bg-[#F7F3EA] p-6">
                <div className="flex items-center gap-2 text-[#444B35]">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                  <h3 className="text-lg font-semibold">Sample Order Receipt (Simulated)</h3>
                </div>
                <p className="mt-2 text-xs text-[#5D4B3D]">
                  Reference: <strong className="font-semibold text-[#382419]">{activeReceipt.orderRef}</strong> ·
                  Customer: {activeReceipt.customerLabel}
                </p>
                <ul className="mt-3 divide-y divide-[#E4D7C5] text-xs text-[#382419]">
                  {activeReceipt.lines.map((l) => (
                    <li key={`${l.productId}-${l.variantId}`} className="flex justify-between py-2">
                      <span>
                        {l.quantity} × {l.productName} ({l.shadeName})
                      </span>
                      <span className="font-semibold">{formatINRFromPaise(l.lineTotalPaise)}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-3 flex justify-between border-t border-[#D9C6AF] pt-3 text-sm font-semibold text-[#382419]">
                  <span>Sample total (delivery ₹0 · tax ₹0)</span>
                  <span>{formatINRFromPaise(activeReceipt.totalPaise)}</span>
                </div>
                <p className="mt-2 text-[11.5px] text-[#6E5C4D]">{activeReceipt.note}</p>
              </div>
            )}

            {pricedBag.lines.length === 0 ? (
              <div className="border border-[#D9C6AF] bg-[#F7F3EA] p-8 text-center">
                <p className="text-sm text-[#5D4B3D]">Your concept bag is empty.</p>
                <button
                  type="button"
                  onClick={() => setTab('collection')}
                  className="mt-4 inline-flex items-center gap-1.5 bg-[#444B35] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F7F3EA]"
                >
                  <span>Browse 3 sample products</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <div className="grid gap-8 lg:grid-cols-12">
                <div className="space-y-3 lg:col-span-7">
                  {pricedBag.lines.map((line) => (
                    <div
                      key={`${line.productId}-${line.variantId}`}
                      className="flex flex-wrap items-center justify-between gap-4 border border-[#D9C6AF] bg-[#F7F3EA] p-4"
                    >
                      <div>
                        <p className="font-semibold text-[#382419]">{line.productName}</p>
                        <p className="text-xs text-[#6E5C4D]">
                          Shade: {line.shadeName} · {formatINRFromPaise(line.unitPricePaise)} each
                        </p>
                        {line.staleReason && (
                          <p className="mt-1 text-[11px] font-semibold text-[#B35D53]">
                            {line.staleReason}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="inline-flex items-center border border-[#D9C6AF] bg-[#FBF8F2]">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${line.productName} ${line.shadeName}`}
                            onClick={() => handleQtyChange(line, line.quantity - 1)}
                            className="px-2.5 py-1.5 text-[#382419]"
                          >
                            <Minus className="h-3 w-3" aria-hidden="true" />
                          </button>
                          <span className="min-w-[1.8rem] text-center text-xs font-semibold text-[#382419]">
                            {line.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${line.productName} ${line.shadeName}`}
                            onClick={() => handleQtyChange(line, line.quantity + 1)}
                            className="px-2.5 py-1.5 text-[#382419]"
                          >
                            <Plus className="h-3 w-3" aria-hidden="true" />
                          </button>
                        </div>
                        <span className="min-w-[4.5rem] text-right text-sm font-semibold text-[#382419]">
                          {formatINRFromPaise(line.lineTotalPaise)}
                        </span>
                        <button
                          type="button"
                          aria-label={`Remove ${line.productName} ${line.shadeName}`}
                          onClick={() => handleRemove(line)}
                          className="p-1.5 text-[#B35D53] hover:text-[#382419]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="border border-[#D9C6AF] bg-[#EFE8DB] p-5 lg:col-span-5">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#444B35]">
                    Guest Review · Simulated Checkout
                  </h3>
                  <label className="mt-4 block text-xs font-medium text-[#382419]">
                    Synthetic guest label
                    <input
                      type="text"
                      value={guestName}
                      onChange={(e) => setGuestName(e.target.value)}
                      className="mt-1 w-full border border-[#D9C6AF] bg-[#FBF8F2] px-3 py-2 text-xs text-[#382419]"
                    />
                  </label>
                  <dl className="mt-4 space-y-2 border-t border-[#D9C6AF] pt-4 text-xs text-[#5D4B3D]">
                    <div className="flex justify-between">
                      <dt>Sample subtotal</dt>
                      <dd className="font-semibold text-[#382419]">
                        {formatINRFromPaise(pricedBag.totalPaise)}
                      </dd>
                    </div>
                    <div className="flex justify-between">
                      <dt>Sample delivery & taxes</dt>
                      <dd>₹0 (assumed zero for demo)</dd>
                    </div>
                    <div className="flex justify-between border-t border-[#D9C6AF] pt-2 text-sm font-semibold text-[#382419]">
                      <dt>Total</dt>
                      <dd>{formatINRFromPaise(pricedBag.totalPaise)}</dd>
                    </div>
                  </dl>
                  <button
                    type="button"
                    onClick={handleCompleteOrder}
                    className="mt-5 w-full bg-[#444B35] py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F7F3EA] hover:bg-[#382419]"
                  >
                    Complete demo order
                  </button>
                  <p className="mt-2 text-[11px] text-[#6E5C4D]">
                    Repeat-safe submission key: {checkoutKey}. No payment or real shipping occurs.
                  </p>
                </div>
              </div>
            )}
          </div>
        )}

        {/* DEMO CONTACT FORM */}
        {tab === 'contact' && (
          <form onSubmit={handleEnquirySubmit} className="max-w-xl space-y-4">
            <p className="text-xs leading-relaxed text-[#5D4B3D]">
              Separate sandbox enquiry form — completely disconnected from the portfolio’s live
              inbox. Valid entries stay in this browser’s scoped demo store only.
            </p>
            <label className="block text-xs font-semibold text-[#382419]">
              Topic
              <select
                value={enqTopic}
                onChange={(e) => setEnqTopic(e.target.value)}
                className="mt-1 w-full border border-[#D9C6AF] bg-[#F7F3EA] px-3 py-2 text-xs font-normal text-[#382419]"
              >
                <option value="Finish comparison help">Finish comparison help</option>
                <option value="Shade selection question">Shade selection question</option>
                <option value="Offline Jaipur pilot idea">Offline Jaipur pilot idea</option>
              </select>
              {enqErrors.topic && <span className="mt-1 block text-[11px] text-[#B35D53]">{enqErrors.topic}</span>}
            </label>
            <label className="block text-xs font-semibold text-[#382419]">
              Sample name
              <input
                type="text"
                value={enqName}
                onChange={(e) => setEnqName(e.target.value)}
                placeholder="e.g. Riya (sample)"
                className="mt-1 w-full border border-[#D9C6AF] bg-[#F7F3EA] px-3 py-2 text-xs font-normal text-[#382419]"
              />
              {enqErrors.sampleName && (
                <span className="mt-1 block text-[11px] text-[#B35D53]">{enqErrors.sampleName}</span>
              )}
            </label>
            <label className="block text-xs font-semibold text-[#382419]">
              Message
              <textarea
                rows={3}
                value={enqMessage}
                onChange={(e) => setEnqMessage(e.target.value)}
                placeholder="Ask a sample product question (no personal data please)..."
                className="mt-1 w-full border border-[#D9C6AF] bg-[#F7F3EA] px-3 py-2 text-xs font-normal text-[#382419]"
              />
              {enqErrors.message && (
                <span className="mt-1 block text-[11px] text-[#B35D53]">{enqErrors.message}</span>
              )}
            </label>
            <button
              type="submit"
              className="bg-[#444B35] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#F7F3EA] hover:bg-[#382419]"
            >
              Save demo enquiry
            </button>
            {enqSuccess && (
              <p role="status" className="text-xs font-semibold text-[#444B35]">
                {enqSuccess}
              </p>
            )}
          </form>
        )}

        {/* SIMULATED ADMIN & STOCK */}
        {tab === 'admin' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E4D7C5] pb-4">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 text-[#444B35]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-semibold text-[#382419]">
                    Stock & Test Records (UI Simulation — Current role: {role})
                  </h3>
                  <p className="text-xs text-[#6E5C4D]">
                    Independent of real accounts. Server-enforced auth is listed as proposed.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setCatalogue(cloneCatalogue(DEFAULT_SHOP_CATALOGUE));
                  setAdminMessage('Default sample stock restored.');
                }}
                className="border border-[#D9C6AF] bg-[#F7F3EA] px-3 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#382419]"
              >
                Restore defaults
              </button>
            </div>

            {adminMessage && (
              <p
                role="status"
                className={`border p-3 text-xs font-medium ${
                  role === 'admin'
                    ? 'border-[#747956] bg-[#F7F3EA] text-[#444B35]'
                    : 'border-[#B35D53] bg-[#FBF8F2] text-[#B35D53]'
                }`}
              >
                {adminMessage}
              </p>
            )}

            <div className="overflow-x-auto">
              <table className="w-full min-w-[560px] text-left text-xs">
                <thead className="bg-[#EFE8DB] text-[10px] font-semibold uppercase tracking-[0.12em] text-[#444B35]">
                  <tr>
                    <th className="px-3 py-2.5">Product</th>
                    <th className="px-3 py-2.5">Shade</th>
                    <th className="px-3 py-2.5">Sample price</th>
                    <th className="px-3 py-2.5">Stock</th>
                    <th className="px-3 py-2.5">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E4D7C5]">
                  {catalogue.flatMap((prod) =>
                    prod.variants.map((v) => (
                      <tr key={v.id}>
                        <td className="px-3 py-2.5 font-medium text-[#382419]">{prod.name}</td>
                        <td className="px-3 py-2.5">{v.shadeName}</td>
                        <td className="px-3 py-2.5">{formatINRFromPaise(prod.pricePaise)}</td>
                        <td className="px-3 py-2.5">
                          {v.stock} ({v.available && v.stock > 0 ? 'Available' : 'Unavailable'})
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => handleStockUpdate(prod.id, v.id, v.stock + 5, true)}
                              className="border border-[#D9C6AF] bg-[#F7F3EA] px-2.5 py-1 text-[10.5px] font-semibold text-[#382419]"
                            >
                              +5 stock
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleStockUpdate(prod.id, v.id, v.available ? 0 : 10, !v.available)
                              }
                              className="border border-[#D9C6AF] bg-[#F7F3EA] px-2.5 py-1 text-[10.5px] font-semibold text-[#382419]"
                            >
                              {v.available ? 'Mark out' : 'Restock'}
                            </button>
                          </div>
                        </td>
                      </tr>
                    )),
                  )}
                </tbody>
              </table>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="border border-[#D9C6AF] bg-[#F7F3EA] p-4">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#747956]">
                  Test Orders ({receipts.length})
                </p>
                {receipts.length === 0 ? (
                  <p className="mt-2 text-xs text-[#6E5C4D]">No simulated orders yet.</p>
                ) : (
                  <ul className="mt-2 space-y-1.5 text-xs text-[#382419]">
                    {receipts.map((r) => (
                      <li key={r.orderRef}>
                        {r.orderRef} — {formatINRFromPaise(r.totalPaise)} ({r.customerLabel})
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="border border-[#D9C6AF] bg-[#F7F3EA] p-4">
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[#747956]">
                  Saved Demo Enquiries ({enquiries.length})
                </p>
                {enquiries.length === 0 ? (
                  <p className="mt-2 text-xs text-[#6E5C4D]">No local enquiries saved yet.</p>
                ) : (
                  <ul className="mt-2 space-y-1.5 text-xs text-[#382419]">
                    {enquiries.map((e) => (
                      <li key={e.id}>
                        <strong>{e.sampleName}</strong> ({e.topic}): {e.message}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </div>
        )}

        {/* HOW THIS WORKS */}
        {tab === 'how' && (
          <div id="shop-how-it-works" className="space-y-6 text-[13px] leading-relaxed text-[#5D4B3D]">
            <div className="flex items-center gap-2 text-[#444B35]">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              <h3 className="text-sm font-semibold uppercase tracking-[0.14em]">
                Actual Runtime & Proposed API Contract
              </h3>
            </div>
            <p>
              This portfolio preview runs as a client-side React 19 + TypeScript + Vite SPA with no
              live backend database or payment server. All cart pricing (stored in integer paise),
              stock updates, mock receipts and enquiries run through pure TypeScript functions and
              persist in versioned, scoped browser storage (<code>{AURANA_SHOP_STORAGE_KEY}</code>).
            </p>
            <div className="border border-[#D9C6AF] bg-[#EFE8DB] p-4 text-xs text-[#382419]">
              <p className="font-semibold uppercase tracking-[0.12em] text-[#747956]">
                Data-flow diagram
              </p>
              <p className="mt-2">
                Variant ID + Quantity → Pure Validator (`auranaShopEngine`) → Integer-paise INR
                Total → Duplicate-safe Receipt / Local Storage → Confirmation Readback
              </p>
            </div>
            <div>
              <p className="mb-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-[#747956]">
                Proposed backend endpoints (not deployed — browser equivalents active)
              </p>
              <ul className="space-y-1 border border-[#D9C6AF] bg-[#F7F3EA] p-4 font-mono text-[11.5px] text-[#382419]">
                <li>GET /demo/aurana/products — list & filter sample catalogue</li>
                <li>GET /demo/aurana/products/:id — fetch product, variants & artwork</li>
                <li>PUT /demo/aurana/cart — validate quantities & recalculate lines</li>
                <li>POST /demo/aurana/orders — repeat-safe demo receipt creation</li>
                <li>POST /demo/aurana/enquiries — accept synthetic support draft</li>
                <li>PATCH /demo/aurana/admin/products/:id — server-gated stock update (Proposed)</li>
              </ul>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
