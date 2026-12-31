// Verbindung zu App Store und Google Play. Läuft nur in der App, im Browser bleibt NATIV leer.
import {Capacitor} from '@capacitor/core';
import {NativePurchases,PURCHASE_TYPE} from '@capgo/native-purchases';
import {Share} from '@capacitor/share';
const C=window.SLK_CFG,T=PURCHASE_TYPE.INAPP;
if(Capacitor.isNativePlatform()){
 const gilt=p=>{if(p.productIdentifier!==C.produkt||p.revocationDate)return false;
  if(Capacitor.getPlatform()!=='android')return true;
  return p.purchaseState==='PURCHASED'||p.purchaseState==='1'};
 const hat=async()=>{const{purchases}=await NativePurchases.getPurchases({productType:T});return purchases.some(gilt)};
 window.NATIV={hat,
  preis:async()=>{const{product}=await NativePurchases.getProduct({productIdentifier:C.produkt,productType:T});return product.priceString},
  kaufen:async()=>{const t=await NativePurchases.purchaseProduct({productIdentifier:C.produkt,productType:T,quantity:1});return gilt(t)||await hat()},
  zurueck:async()=>{await NativePurchases.restorePurchases();return hat()}};
 C.teilen=async o=>{try{await Share.share(o);return true}catch(e){return /cancel/i.test(String(e&&e.message))}};
}
