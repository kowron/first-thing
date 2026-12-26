/* O2: maly raster trojkatow z buforem glebokosci. v: x,y (px), d (wieksze = blizej); a: K cech na wierzcholek. */
void raster(int nt, const int *t, const float *v, const float *a, int K, int oid, int W, int H, float *z, int *id, float *b) {
  for (int i = 0; i < nt; i++) {
    const int i0 = t[3*i], i1 = t[3*i+1], i2 = t[3*i+2];
    const float x0 = v[3*i0], y0 = v[3*i0+1], x1 = v[3*i1], y1 = v[3*i1+1], x2 = v[3*i2], y2 = v[3*i2+1];
    float mx = x0 < x1 ? x0 : x1; if (x2 < mx) mx = x2; float Mx = x0 > x1 ? x0 : x1; if (x2 > Mx) Mx = x2;
    float my = y0 < y1 ? y0 : y1; if (y2 < my) my = y2; float My = y0 > y1 ? y0 : y1; if (y2 > My) My = y2;
    int X0 = (int)(mx-.5f), X1 = (int)(Mx+1), Y0 = (int)(my-.5f), Y1 = (int)(My+1);
    if (X0 < 0) X0 = 0; if (Y0 < 0) Y0 = 0; if (X1 >= W) X1 = W-1; if (Y1 >= H) Y1 = H-1;
    const float ar = (x1-x0)*(y2-y0)-(x2-x0)*(y1-y0); if (ar > -1e-9f && ar < 1e-9f) continue; const float q = 1.f/ar;
    for (int y = Y0; y <= Y1; y++) for (int x = X0; x <= X1; x++) {
      const float px = x+.5f, py = y+.5f;
      const float w1 = ((px-x0)*(y2-y0)-(x2-x0)*(py-y0))*q, w2 = ((x1-x0)*(py-y0)-(px-x0)*(y1-y0))*q, w0 = 1-w1-w2;
      if (w0 < -1e-4f || w1 < -1e-4f || w2 < -1e-4f) continue;
      const float d = w0*v[3*i0+2]+w1*v[3*i1+2]+w2*v[3*i2+2]; const long k = (long)y*W+x;
      if (d <= z[k]) continue;
      z[k] = d; id[k] = oid; float *o = b+k*K; const float *a0 = a+(long)i0*K, *a1 = a+(long)i1*K, *a2 = a+(long)i2*K;
      for (int j = 0; j < K; j++) o[j] = w0*a0[j]+w1*a1[j]+w2*a2[j];
    }
  }
}
