/* Fond les coins d'un même point qui appartiennent à la même surface lisse : même direction (< ~40°) et couleur voisine.
   gcc -O3 -shared -fPIC -o fusion.so fusion.c */
#include <stdlib.h>
#include <math.h>
/* n coins triés par point : id[], normale N[3n], couleur C[k*n] ; sort groupe[] et couleur moyenne G[k*groupes] */
int fond(int n,const int*id,const float*N,const float*C,int k,float cosmin,float tol,int*groupe,float*G,float*poids){
  int g=0;
  for(int a=0;a<n;){int b=a;while(b<n&&id[b]==id[a])b++;int g0=g;
    for(int i=a;i<b;i++){int m=-1;float best=1e9;
      for(int q=g0;q<g;q++){ /* direction : comparée au premier coin du groupe */
        int r=(int)poids[q*2+1];float d=N[3*i]*N[3*r]+N[3*i+1]*N[3*r+1]+N[3*i+2]*N[3*r+2];if(d<cosmin)continue;
        float e=0;for(int c=0;c<k;c++){float x=fabsf(C[i*k+c]-G[q*k+c]/poids[q*2]);if(x>e)e=x;}
        if(e<=tol&&e<best){best=e;m=q;}}
      if(m<0){m=g++;poids[m*2]=0;poids[m*2+1]=(float)i;for(int c=0;c<k;c++)G[m*k+c]=0;}
      poids[m*2]+=1;for(int c=0;c<k;c++)G[m*k+c]+=C[i*k+c];groupe[i]=m;}
    a=b;}
  for(int q=0;q<g;q++)for(int c=0;c<k;c++)G[q*k+c]/=poids[q*2];
  return g;}
