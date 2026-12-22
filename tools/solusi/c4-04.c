#include <stdio.h>

int main() {
    int nilai;
    scanf("%d", &nilai);
    if (nilai >= 75)
        printf("Lulus\n");
    else
        printf("Remedial\n");
    return 0;
}
