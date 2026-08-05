#include<stdio.h>
#include<math.h>
float a3, a2, a1, a0;
#define f(x) (a3*(x)*(x)*(x)+a2*(x)*(x)+a1*(x)+a0)

int main()
{
  
  float x0,x1,x2,E,ER,fx0,fx1;
  printf("Enter the coefficient (a3,a2,a1,a0):\n");
  scanf("%f %f %f %f", &a3, &a2, &a1, &a0);
  printf("Enter the initial guess (x0) and error (E):\n");
  scanf("%f %f %f", &x0,&x1,&E);

  while(1)
  {
    fx0=f(x0);
    fx1=f(x1);
    x2 = x1- (fx1*(x1-x0))/(fx1-fx0);
    ER= (x2-x1)/x1;

    if(fabs(ER)<E)
    {
        printf("Rootis %f", x2);
        break;
    }
    x0 = x1;
    x1 = x2;
  }
return 0;
}