#include <stdio.h>

int main() {
    int kode;
    scanf("%d", &kode);
    switch (kode) {
        case 1: printf("Januari\n"); break;
        case 2: printf("Februari\n"); break;
        case 3: printf("Maret\n"); break;
        case 4: printf("April\n"); break;
        default: printf("Tidak dikenal\n"); break;
    }
    return 0;
}
