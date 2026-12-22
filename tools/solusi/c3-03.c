#include <stdio.h>

int main() {
    int alas, tinggi;
    scanf("%d %d", &alas, &tinggi);
    float luas = (float) alas * tinggi / 2;
    printf("%.2f\n", luas);
    return 0;
}
