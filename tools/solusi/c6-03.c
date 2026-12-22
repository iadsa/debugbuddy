#include <stdio.h>

int main() {
    int kode;
    scanf("%d", &kode);
    switch (kode) {
        case 1: printf("Nasi\n"); break;
        case 2: printf("Mie\n"); break;
        default: printf("Menu tidak ada\n"); break;
    }
    return 0;
}
