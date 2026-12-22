#include <stdio.h>

int main() {
    int harga;
    scanf("%d", &harga);
    if (harga >= 100000) {
        printf("Diskon\n");
        harga = harga - harga * 10 / 100;
    }
    printf("%d\n", harga);
    return 0;
}
