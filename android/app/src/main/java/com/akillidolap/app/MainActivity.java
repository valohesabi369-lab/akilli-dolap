package com.akillidolap.app;

import android.os.Bundle; // Bunu ekle
import com.getcapacitor.BridgeActivity;
import com.revenuecat.purchases.capacitor.PurchasesPlugin; // Bunu ekle

public class MainActivity extends BridgeActivity {
    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(PurchasesPlugin.class); // Eklentiyi kaydet
        super.onCreate(savedInstanceState);
    }
}